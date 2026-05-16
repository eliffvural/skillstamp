import {
  Award,
  ExternalLink,
  Loader2,
  LogOut,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import {
  getAddress,
  getNetworkDetails,
  isConnected,
  requestAccess,
} from "@stellar/freighter-api";
import { fetchAccount } from "./lib/account";
import {
  CONTRACT_ID,
  NETWORK_PASSPHRASE,
  createSkillStampClient,
} from "./lib/skillstamp";
import type { AccountDetails, NetworkDetails } from "./types";

const explorerUrl = `https://stellar.expert/explorer/testnet/contract/${CONTRACT_ID}`;
const labUrl = `https://lab.stellar.org/r/testnet/contract/${CONTRACT_ID}`;
const defaultSkill = "Rust Soroban";

function shortAddress(address: string) {
  return `${address.slice(0, 6)}...${address.slice(-6)}`;
}

function readError(error: unknown) {
  if (error instanceof Error) return error.message;
  return "Unexpected error.";
}

export default function App() {
  const [address, setAddress] = useState("");
  const [network, setNetwork] = useState<NetworkDetails | null>(null);
  const [account, setAccount] = useState<AccountDetails | null>(null);
  const [admin, setAdmin] = useState("");
  const [stampCount, setStampCount] = useState(0);
  const [totalStamps, setTotalStamps] = useState(0);
  const [skill, setSkill] = useState(defaultSkill);
  const [recipient, setRecipient] = useState("");
  const [ownsSkill, setOwnsSkill] = useState(false);
  const [status, setStatus] = useState("Connect Freighter to inspect stamps");
  const [error, setError] = useState("");
  const [isBusy, setIsBusy] = useState(false);

  const connected = Boolean(address);
  const isIssuer = connected && address === admin;
  const client = useMemo(() => createSkillStampClient(address), [address]);

  const refreshContract = useCallback(
    async (walletAddress: string, selectedSkill = skill) => {
      const readClient = createSkillStampClient(walletAddress);
      const [adminTx, stampCountTx, totalTx, hasStampTx] = await Promise.all([
        readClient.get_admin(),
        readClient.get_stamp_count({ user: walletAddress }),
        readClient.get_total_stamps(),
        readClient.has_stamp({ user: walletAddress, skill: selectedSkill }),
      ]);

      setAdmin(adminTx.result);
      setStampCount(Number(stampCountTx.result));
      setTotalStamps(Number(totalTx.result));
      setOwnsSkill(Boolean(hasStampTx.result));
    },
    [skill],
  );

  const refreshAccount = useCallback(
    async (walletAddress = address) => {
      if (!walletAddress) return;

      setIsBusy(true);
      setError("");
      try {
        const [nextAccount, nextNetwork] = await Promise.all([
          fetchAccount(walletAddress),
          getNetworkDetails(),
          refreshContract(walletAddress),
        ]);

        if ("error" in nextNetwork && nextNetwork.error) {
          throw new Error(String(nextNetwork.error));
        }

        setAccount(nextAccount);
        setNetwork(nextNetwork as NetworkDetails);
        setRecipient(walletAddress);
        setStatus("Wallet and contract data refreshed");
      } catch (nextError) {
        setError(readError(nextError));
      } finally {
        setIsBusy(false);
      }
    },
    [address, refreshContract],
  );

  async function connectWallet() {
    setIsBusy(true);
    setError("");

    try {
      const freighter = await isConnected();
      if ("error" in freighter && freighter.error) {
        throw new Error(String(freighter.error));
      }
      if (!freighter.isConnected) {
        throw new Error("Freighter extension was not found.");
      }

      const access = await requestAccess();
      if ("error" in access && access.error) {
        throw new Error(String(access.error));
      }

      const walletAddress = access.address || (await getAddress()).address;
      if (!walletAddress) {
        throw new Error("Wallet access was not granted.");
      }

      setAddress(walletAddress);
      await refreshAccount(walletAddress);
    } catch (nextError) {
      setError(readError(nextError));
    } finally {
      setIsBusy(false);
    }
  }

  function disconnectWallet() {
    setAddress("");
    setNetwork(null);
    setAccount(null);
    setStampCount(0);
    setTotalStamps(0);
    setOwnsSkill(false);
    setError("");
    setStatus("Wallet disconnected");
  }

  async function checkSkill() {
    if (!address) return;

    setIsBusy(true);
    setError("");
    try {
      await refreshContract(address, skill);
      setStatus(`Skill lookup complete: ${skill}`);
    } catch (nextError) {
      setError(readError(nextError));
    } finally {
      setIsBusy(false);
    }
  }

  async function issueStamp() {
    if (!address || !recipient || !skill) return;

    setIsBusy(true);
    setError("");
    setStatus("Waiting for issuer signature in Freighter");

    try {
      const tx = await client.issue_stamp({ to: recipient, skill });
      const sent = await tx.signAndSend();

      setStatus(`Stamp issued. Recipient now has ${sent.result} stamp(s).`);
      await refreshContract(address, skill);
    } catch (nextError) {
      setError(readError(nextError));
      setStatus("Stamp could not be issued");
    } finally {
      setIsBusy(false);
    }
  }

  return (
    <main className="shell">
      <section className="topbar">
        <div>
          <p className="eyebrow">Stellar Soroban Credential dApp</p>
          <h1>SkillStamp</h1>
        </div>

        <div className="actions">
          {connected ? (
            <>
              <button
                className="icon-button"
                onClick={() => refreshAccount()}
                disabled={isBusy}
                title="Refresh account"
                type="button"
              >
                <RefreshCw size={18} />
              </button>
              <button
                className="secondary-button"
                onClick={disconnectWallet}
                type="button"
              >
                <LogOut size={18} />
                Disconnect
              </button>
            </>
          ) : (
            <button
              className="primary-button"
              onClick={connectWallet}
              disabled={isBusy}
              type="button"
            >
              <Wallet size={18} />
              Connect Freighter
            </button>
          )}
        </div>
      </section>

      {error && <div className="error">{error}</div>}

      <section className="dashboard">
        <article className="panel dark">
          <div className="panel-header">
            <p>Wallet</p>
            {connected && <ShieldCheck size={18} />}
          </div>
          <strong>{connected ? shortAddress(address) : "Not connected"}</strong>
          <span>{network?.network ?? "TESTNET"}</span>
        </article>

        <article className="panel">
          <div className="panel-header">
            <p>Your Stamps</p>
            <Award size={18} />
          </div>
          <strong>{stampCount}</strong>
          <span>Unique skill credentials</span>
        </article>

        <article className="panel">
          <div className="panel-header">
            <p>Total Issued</p>
            <Sparkles size={18} />
          </div>
          <strong>{totalStamps}</strong>
          <span>Across this contract</span>
        </article>

        <article className="panel">
          <div className="panel-header">
            <p>XLM Balance</p>
          </div>
          <strong>{account?.xlmBalance ?? "0.0000000"}</strong>
          <span>Horizon Testnet</span>
        </article>
      </section>

      <section className="workspace">
        <div className="contract-card">
          <p className="eyebrow">Smart Contract</p>
          <h2>Skill credential registry</h2>
          <p className="contract-id">{CONTRACT_ID}</p>
          <div className="links">
            <a href={explorerUrl} target="_blank" rel="noreferrer">
              Explorer <ExternalLink size={14} />
            </a>
            <a href={labUrl} target="_blank" rel="noreferrer">
              Stellar Lab <ExternalLink size={14} />
            </a>
          </div>
        </div>

        <div className="form-panel">
          <label>
            Skill name
            <input
              value={skill}
              onChange={(event) => setSkill(event.target.value)}
              placeholder="Rust Soroban"
            />
          </label>
          <button
            className="secondary-button full"
            onClick={checkSkill}
            disabled={!connected || isBusy}
            type="button"
          >
            Check my stamp
          </button>
          <div className={ownsSkill ? "result owned" : "result"}>
            {ownsSkill ? "You own this stamp" : "Stamp not found for wallet"}
          </div>
        </div>

        <div className="form-panel">
          <div className="panel-header">
            <p>Issuer Mode</p>
            {isIssuer && <ShieldCheck size={18} />}
          </div>
          <label>
            Recipient wallet
            <input
              value={recipient}
              onChange={(event) => setRecipient(event.target.value)}
              placeholder="G..."
            />
          </label>
          <button
            className="primary-button full"
            onClick={issueStamp}
            disabled={!isIssuer || isBusy}
            type="button"
          >
            {isBusy ? <Loader2 className="spin" size={18} /> : <Award size={18} />}
            Issue stamp
          </button>
          <div className="hint">
            Issuer: {admin ? shortAddress(admin) : "Loading..."}
          </div>
        </div>
      </section>

      <section className="details">
        <article className="panel wide">
          <div className="panel-header">
            <p>Account Details</p>
          </div>
          <dl>
            <div>
              <dt>Sequence</dt>
              <dd>{account?.sequence ?? "-"}</dd>
            </div>
            <div>
              <dt>Subentries</dt>
              <dd>{account?.subentryCount ?? "-"}</dd>
            </div>
            <div>
              <dt>Last Ledger</dt>
              <dd>{account?.lastModifiedLedger ?? "-"}</dd>
            </div>
            <div>
              <dt>Network Passphrase</dt>
              <dd>{network?.networkPassphrase ?? NETWORK_PASSPHRASE}</dd>
            </div>
          </dl>
        </article>

        <article className="panel wide">
          <div className="panel-header">
            <p>Status</p>
          </div>
          <strong className="status-text">{status}</strong>
          <span>Only the issuer wallet can create new stamps.</span>
        </article>
      </section>
    </main>
  );
}
