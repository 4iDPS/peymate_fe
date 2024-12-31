import type { AuthClient } from "@dfinity/auth-client";
import { Buffer } from "buffer";
window.Buffer = Buffer;

export const createTonWallet = async ({ client }: { client: AuthClient }) => {
  const WalletContractV4 = (await import("@ton/ton")).WalletContractV4;
  const identity = client.getIdentity();
  const principal = identity.getPrincipal().toString();

  console.log({ principal });

  const publicKey = Buffer.from(principal, "hex");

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
