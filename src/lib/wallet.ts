import type { AuthClient } from '@dfinity/auth-client';
import { keyPairFromSecretKey } from '@ton/crypto';
import { Buffer } from 'buffer';
window.Buffer = Buffer;

export const getWalletFromPrivateKey = async (privateSecretKey: string) => {
  const WalletContractV4 = (await import('@ton/ton')).WalletContractV4;

  const privateKey = Buffer.from(privateSecretKey, 'hex');
  const keyPair = keyPairFromSecretKey(privateKey);

  // Create wallet contract
  const workchain = 0; // Usually you need a workchain 0
  const wallet = WalletContractV4.create({ workchain, publicKey: keyPair.publicKey });

  return wallet;
};

/** MIGHT BE USE LATER DO NOT DELETE. TEST LATER AFTER CNY */
export const _createTonWallet = async ({ client }: { client: AuthClient }) => {
  const WalletContractV4 = (await import('@ton/ton')).WalletContractV4;
  const identity = client.getIdentity();
  const principal = identity.getPrincipal().toString();

  console.log({ principal });

  const publicKey = Buffer.from(principal, 'hex');

  const wallet = WalletContractV4.create({
    workchain: 0,
    publicKey,
  });

  const address = wallet.address.toString({
    testOnly: false,
    bounceable: false,
  });

  return { wallet, address };
};
