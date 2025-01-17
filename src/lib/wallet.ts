import { keyPairFromSecretKey } from '@ton/crypto';
import axios from 'axios';
import { Buffer } from 'buffer';
window.Buffer = Buffer;

const tonEndpoint = process.env.TON_TESTNET ?? '';
const tonApiEndpoint = process.env.TON_API_TESTNET ?? '';

export const getWalletFromPrivateKey = async (privateSecretKey: string) => {
  const WalletContractV4 = (await import('@ton/ton')).WalletContractV4;

  const privateKey = Buffer.from(privateSecretKey, 'hex');
  const keyPair = keyPairFromSecretKey(privateKey);

  // Create wallet contract
  const workchain = 0; // Usually you need a workchain 0
  const wallet = WalletContractV4.create({ workchain, publicKey: keyPair.publicKey });

  return wallet;
};

export const sendTON = async ({
  privateSecretKey,
  toAddress,
  amount,
}: {
  privateSecretKey: string;
  toAddress: string;
  amount: string;
}) => {
  const ton = await import('@ton/ton');
  const wallet = await getWalletFromPrivateKey(privateSecretKey);

  // Create Client
  const client = new ton.TonClient({
    endpoint: tonEndpoint,
  });

  const contract = client.open(wallet);

  const privateKey = Buffer.from(privateSecretKey, 'hex');
  const keyPair = keyPairFromSecretKey(privateKey);

  // Create a transfer
  const seqno: number = await contract.getSeqno();
  await contract.createTransfer({
    seqno,
    secretKey: keyPair.secretKey,
    messages: [
      ton.internal({
        value: amount,
        to: toAddress,
        body: 'send ton',
      }),
    ],
  });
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
