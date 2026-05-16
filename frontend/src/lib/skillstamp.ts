import { signTransaction } from "@stellar/freighter-api";
import * as SkillStamp from "skillstamp";

export const RPC_URL =
  import.meta.env.VITE_SOROBAN_RPC_URL ?? "https://soroban-testnet.stellar.org";

export const CONTRACT_ID = SkillStamp.networks.testnet.contractId;
export const NETWORK_PASSPHRASE = SkillStamp.networks.testnet.networkPassphrase;

export function createSkillStampClient(publicKey?: string) {
  return new SkillStamp.Client({
    ...SkillStamp.networks.testnet,
    rpcUrl: RPC_URL,
    publicKey,
    signTransaction: (xdr, options) =>
      signTransaction(xdr, {
        ...options,
        address: publicKey,
        networkPassphrase: NETWORK_PASSPHRASE,
      }),
  });
}
