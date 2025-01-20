import { keyPairFromSecretKey } from '@ton/crypto';
import { SendMode } from '@ton/ton';
import axios from 'axios';
import { Buffer } from 'buffer';
window.Buffer = Buffer;

const tonEndpoint = process.env.TON_TESTNET ?? '';
const tonApiEndpoint = process.env.TON_API_TESTNET ?? '';

export const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const getWalletFromPrivateKey = async (privateSecretKey: string) => {
  const WalletContractV4 = (await import('@ton/ton')).WalletContractV4;

  const privateKey = Buffer.from(privateSecretKey, 'hex');
  const keyPair = keyPairFromSecretKey(privateKey);

  // Create wallet contract
  const workchain = 0; // Usually you need a workchain 0
  const wallet = WalletContractV4.create({ workchain, publicKey: keyPair.publicKey });

  return wallet;
};

export interface SendTonOptions {
  privateSecretKey: string;
  toAddress: string;
  amount: string;
  body?: string;
}

export const sendTON = async ({
  privateSecretKey,
  toAddress,
  amount,
  body = '',
}: SendTonOptions) => {
  const TonWeb = (await import('tonweb')).default;
  if (!TonWeb.Address.isValid(toAddress)) throw new Error('Invalid wallet address');

  const ton = await import('@ton/ton');
  const wallet = await getWalletFromPrivateKey(privateSecretKey);

  // Create Client
  const client = new ton.TonClient({
    endpoint: tonEndpoint,
  });

  const walletContract = client.open(wallet);

  // TODO: check wallet balance before continuing

  const privateKey = Buffer.from(privateSecretKey, 'hex');
  const keyPair = keyPairFromSecretKey(privateKey);

  // Create a transfer
  const seqno: number = await walletContract.getSeqno();
  const transfer = await walletContract.createTransfer({
    seqno,
    secretKey: keyPair.secretKey,
    sendMode: SendMode.IGNORE_ERRORS | SendMode.PAY_GAS_SEPARATELY,
    messages: [
      ton.internal({
        value: amount,
        to: toAddress,
        bounce: false,
        body,
      }),
    ],
  });

  await sleep(1500);
  await walletContract.send(transfer);

  let currentSeqno = seqno;
  while (currentSeqno == seqno) {
    console.log('waiting for transaction to confirm...');
    await sleep(1500);
    currentSeqno = await walletContract.getSeqno();
  }
  console.log('transaction confirmed!');

  await sleep(1500);
  const [tx] = await client.getTransactions(wallet.address, {
    limit: 1,
  });

  const txHash = tx.hash().toString('base64');

  return {
    txHash,
    seqno,
    amount,
    toAddress,
    body,
  };
};

export const estimateFee = async ({ privateSecretKey, toAddress, amount }: SendTonOptions) => {
  const TonWeb = (await import('tonweb')).default;
  if (!TonWeb.Address.isValid(toAddress)) throw new Error('Invalid wallet address');

  const ton = await import('@ton/ton');
  const wallet = await getWalletFromPrivateKey(privateSecretKey);

  // Create Client
  const client = new ton.TonClient({
    endpoint: tonEndpoint,
  });

  const walletContract = client.open(wallet);

  // TODO: check wallet balance before continuing

  const privateKey = Buffer.from(privateSecretKey, 'hex');
  const keyPair = keyPairFromSecretKey(privateKey);

  // Create a transfer
  const seqno: number = await walletContract.getSeqno();
  const transfer = await walletContract.createTransfer({
    seqno,
    secretKey: keyPair.secretKey,
    sendMode: SendMode.IGNORE_ERRORS | SendMode.PAY_GAS_SEPARATELY,
    messages: [
      ton.internal({
        value: amount,
        to: toAddress,
        bounce: false,
      }),
    ],
  });

  await new Promise(resolve => setTimeout(resolve, 1500));
  const estimatedFee = await client.estimateExternalMessageFee(wallet.address, {
    body: transfer,
    initCode: null,
    initData: null,
    ignoreSignature: true,
  });

  const totalFees =
    estimatedFee.source_fees.fwd_fee +
    estimatedFee.source_fees.storage_fee +
    estimatedFee.source_fees.in_fwd_fee +
    estimatedFee.source_fees.gas_fee;

  return formatBigIntToDecimal(BigInt(totalFees), 9);
};

export const getBalance = async ({ privateSecretKey }: { privateSecretKey: string }) => {
  const ton = await import('@ton/ton');

  const wallet = await getWalletFromPrivateKey(privateSecretKey);

  // Create Client
  const client = new ton.TonClient({
    endpoint: tonEndpoint,
  });
  const contract = client.open(wallet);
  const balance: bigint = await contract.getBalance();

  console.log({ walletAddress: wallet.address.toString(), balance });

  return formatBigIntToDecimal(balance, 9);
};

export const getTransactionHistory = async ({
  privateSecretKey,
  limit,
  lt,
  to_lt,
  hash,
  archival,
}: {
  privateSecretKey: string;
  limit?: number;
  lt?: string;
  to_lt?: string;
  hash?: string;
  archival?: boolean;
}) => {
  const wallet = await getWalletFromPrivateKey(privateSecretKey);

  const address = wallet.address.toString();

  const res = await axios.get(tonApiEndpoint + '/getTransactions', {
    params: {
      address: address,
      limit,
      lt,
      to_lt,
      hash,
      archival,
    },
  });

  return { ...res.data, user_wallet: address };
};

/** MIGHT BE USE LATER DO NOT DELETE. TEST LATER AFTER CNY */
// Helper function to format `bigint` as a decimal string
export const formatBigIntToDecimal = (value: bigint, decimals: number): string => {
  const divisor = BigInt(10 ** decimals);
  const whole = value / divisor; // Get the whole part
  const fractional = value % divisor; // Get the fractional part

  // Pad fractional part with leading zeros if necessary
  const fractionalStr = fractional.toString().padStart(decimals, '0');

  return `${whole.toString()}.${fractionalStr}`;
};
