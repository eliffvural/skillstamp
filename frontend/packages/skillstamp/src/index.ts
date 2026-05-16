import { Buffer } from "buffer";
import { Address } from "@stellar/stellar-sdk";
import {
  AssembledTransaction,
  Client as ContractClient,
  ClientOptions as ContractClientOptions,
  MethodOptions,
  Result,
  Spec as ContractSpec,
} from "@stellar/stellar-sdk/contract";
import type {
  u32,
  i32,
  u64,
  i64,
  u128,
  i128,
  u256,
  i256,
  Option,
  Timepoint,
  Duration,
} from "@stellar/stellar-sdk/contract";
export * from "@stellar/stellar-sdk";
export * as contract from "@stellar/stellar-sdk/contract";
export * as rpc from "@stellar/stellar-sdk/rpc";

if (typeof window !== "undefined") {
  //@ts-ignore Buffer exists
  window.Buffer = window.Buffer || Buffer;
}


export const networks = {
  testnet: {
    networkPassphrase: "Test SDF Network ; September 2015",
    contractId: "CC7PC6VZMISSNSJVD7TEQ6IZQ4G5RNVOEYMAXUAF4KENVVGQGVCYA2QZ",
  }
} as const

export type DataKey = {tag: "Admin", values: void} | {tag: "Stamp", values: readonly [string, string]} | {tag: "UserCount", values: readonly [string]} | {tag: "Total", values: void};

export interface Client {
  /**
   * Construct and simulate a get_admin transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   * Returns the current issuer wallet.
   */
  get_admin: (options?: MethodOptions) => Promise<AssembledTransaction<string>>

  /**
   * Construct and simulate a has_stamp transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   * Returns true when a wallet already owns a specific skill stamp.
   */
  has_stamp: ({user, skill}: {user: string, skill: string}, options?: MethodOptions) => Promise<AssembledTransaction<boolean>>

  /**
   * Construct and simulate a initialize transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   * Sets the issuer wallet. Can only be called once.
   */
  initialize: ({admin}: {admin: string}, options?: MethodOptions) => Promise<AssembledTransaction<null>>

  /**
   * Construct and simulate a issue_stamp transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   * Issues a skill stamp to a wallet and returns the wallet's stamp count.
   */
  issue_stamp: ({to, skill}: {to: string, skill: string}, options?: MethodOptions) => Promise<AssembledTransaction<u32>>

  /**
   * Construct and simulate a get_stamp_count transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   * Returns the number of unique skill stamps owned by a wallet.
   */
  get_stamp_count: ({user}: {user: string}, options?: MethodOptions) => Promise<AssembledTransaction<u32>>

  /**
   * Construct and simulate a get_total_stamps transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   * Returns all unique skill stamps issued by this contract.
   */
  get_total_stamps: (options?: MethodOptions) => Promise<AssembledTransaction<u32>>

}
export class Client extends ContractClient {
  static async deploy<T = Client>(
    /** Options for initializing a Client as well as for calling a method, with extras specific to deploying. */
    options: MethodOptions &
      Omit<ContractClientOptions, "contractId"> & {
        /** The hash of the Wasm blob, which must already be installed on-chain. */
        wasmHash: Buffer | string;
        /** Salt used to generate the contract's ID. Passed through to {@link Operation.createCustomContract}. Default: random. */
        salt?: Buffer | Uint8Array;
        /** The format used to decode `wasmHash`, if it's provided as a string. */
        format?: "hex" | "base64";
      }
  ): Promise<AssembledTransaction<T>> {
    return ContractClient.deploy(null, options)
  }
  constructor(public readonly options: ContractClientOptions) {
    super(
      new ContractSpec([ "AAAAAgAAAAAAAAAAAAAAB0RhdGFLZXkAAAAABAAAAAAAAAAAAAAABUFkbWluAAAAAAAAAQAAAAAAAAAFU3RhbXAAAAAAAAACAAAAEwAAABAAAAABAAAAAAAAAAlVc2VyQ291bnQAAAAAAAABAAAAEwAAAAAAAAAAAAAABVRvdGFsAAAA",
        "AAAAAAAAACJSZXR1cm5zIHRoZSBjdXJyZW50IGlzc3VlciB3YWxsZXQuAAAAAAAJZ2V0X2FkbWluAAAAAAAAAAAAAAEAAAAT",
        "AAAAAAAAAD9SZXR1cm5zIHRydWUgd2hlbiBhIHdhbGxldCBhbHJlYWR5IG93bnMgYSBzcGVjaWZpYyBza2lsbCBzdGFtcC4AAAAACWhhc19zdGFtcAAAAAAAAAIAAAAAAAAABHVzZXIAAAATAAAAAAAAAAVza2lsbAAAAAAAABAAAAABAAAAAQ==",
        "AAAAAAAAADBTZXRzIHRoZSBpc3N1ZXIgd2FsbGV0LiBDYW4gb25seSBiZSBjYWxsZWQgb25jZS4AAAAKaW5pdGlhbGl6ZQAAAAAAAQAAAAAAAAAFYWRtaW4AAAAAAAATAAAAAA==",
        "AAAAAAAAAEZJc3N1ZXMgYSBza2lsbCBzdGFtcCB0byBhIHdhbGxldCBhbmQgcmV0dXJucyB0aGUgd2FsbGV0J3Mgc3RhbXAgY291bnQuAAAAAAALaXNzdWVfc3RhbXAAAAAAAgAAAAAAAAACdG8AAAAAABMAAAAAAAAABXNraWxsAAAAAAAAEAAAAAEAAAAE",
        "AAAAAAAAADxSZXR1cm5zIHRoZSBudW1iZXIgb2YgdW5pcXVlIHNraWxsIHN0YW1wcyBvd25lZCBieSBhIHdhbGxldC4AAAAPZ2V0X3N0YW1wX2NvdW50AAAAAAEAAAAAAAAABHVzZXIAAAATAAAAAQAAAAQ=",
        "AAAAAAAAADhSZXR1cm5zIGFsbCB1bmlxdWUgc2tpbGwgc3RhbXBzIGlzc3VlZCBieSB0aGlzIGNvbnRyYWN0LgAAABBnZXRfdG90YWxfc3RhbXBzAAAAAAAAAAEAAAAE" ]),
      options
    )
  }
  public readonly fromJSON = {
    get_admin: this.txFromJSON<string>,
        has_stamp: this.txFromJSON<boolean>,
        initialize: this.txFromJSON<null>,
        issue_stamp: this.txFromJSON<u32>,
        get_stamp_count: this.txFromJSON<u32>,
        get_total_stamps: this.txFromJSON<u32>
  }
}