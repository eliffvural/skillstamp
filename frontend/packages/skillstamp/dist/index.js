import { Buffer } from "buffer";
import { Client as ContractClient, Spec as ContractSpec, } from "@stellar/stellar-sdk/contract";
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
};
export class Client extends ContractClient {
    options;
    static async deploy(
    /** Options for initializing a Client as well as for calling a method, with extras specific to deploying. */
    options) {
        return ContractClient.deploy(null, options);
    }
    constructor(options) {
        super(new ContractSpec(["AAAAAgAAAAAAAAAAAAAAB0RhdGFLZXkAAAAABAAAAAAAAAAAAAAABUFkbWluAAAAAAAAAQAAAAAAAAAFU3RhbXAAAAAAAAACAAAAEwAAABAAAAABAAAAAAAAAAlVc2VyQ291bnQAAAAAAAABAAAAEwAAAAAAAAAAAAAABVRvdGFsAAAA",
            "AAAAAAAAACJSZXR1cm5zIHRoZSBjdXJyZW50IGlzc3VlciB3YWxsZXQuAAAAAAAJZ2V0X2FkbWluAAAAAAAAAAAAAAEAAAAT",
            "AAAAAAAAAD9SZXR1cm5zIHRydWUgd2hlbiBhIHdhbGxldCBhbHJlYWR5IG93bnMgYSBzcGVjaWZpYyBza2lsbCBzdGFtcC4AAAAACWhhc19zdGFtcAAAAAAAAAIAAAAAAAAABHVzZXIAAAATAAAAAAAAAAVza2lsbAAAAAAAABAAAAABAAAAAQ==",
            "AAAAAAAAADBTZXRzIHRoZSBpc3N1ZXIgd2FsbGV0LiBDYW4gb25seSBiZSBjYWxsZWQgb25jZS4AAAAKaW5pdGlhbGl6ZQAAAAAAAQAAAAAAAAAFYWRtaW4AAAAAAAATAAAAAA==",
            "AAAAAAAAAEZJc3N1ZXMgYSBza2lsbCBzdGFtcCB0byBhIHdhbGxldCBhbmQgcmV0dXJucyB0aGUgd2FsbGV0J3Mgc3RhbXAgY291bnQuAAAAAAALaXNzdWVfc3RhbXAAAAAAAgAAAAAAAAACdG8AAAAAABMAAAAAAAAABXNraWxsAAAAAAAAEAAAAAEAAAAE",
            "AAAAAAAAADxSZXR1cm5zIHRoZSBudW1iZXIgb2YgdW5pcXVlIHNraWxsIHN0YW1wcyBvd25lZCBieSBhIHdhbGxldC4AAAAPZ2V0X3N0YW1wX2NvdW50AAAAAAEAAAAAAAAABHVzZXIAAAATAAAAAQAAAAQ=",
            "AAAAAAAAADhSZXR1cm5zIGFsbCB1bmlxdWUgc2tpbGwgc3RhbXBzIGlzc3VlZCBieSB0aGlzIGNvbnRyYWN0LgAAABBnZXRfdG90YWxfc3RhbXBzAAAAAAAAAAEAAAAE"]), options);
        this.options = options;
    }
    fromJSON = {
        get_admin: (this.txFromJSON),
        has_stamp: (this.txFromJSON),
        initialize: (this.txFromJSON),
        issue_stamp: (this.txFromJSON),
        get_stamp_count: (this.txFromJSON),
        get_total_stamps: (this.txFromJSON)
    };
}
