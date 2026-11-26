import React from "react";
import Button from "react-bootstrap/Button";
import { useWeb3 } from "../context/Web3Context";

export default function Login() {
  const { connectWallet, account, isTeam, loading, connectionStatus, error, connected } = useWeb3();

  return (
    <div className="page-card wallet-page">
      <h2 className="page-title">Your wallet</h2>
      <p>Connect MetaMask to buy fan tokens, trade, and vote in team polls.</p>

      <section className="wallet-panel" aria-live="polite">
        <div className="wallet-panel-heading">
          <span
            className={`wallet-indicator ${connected ? "is-connected" : loading ? "is-pending" : "is-disconnected"}`}
            aria-hidden="true"
          />
          <div>
            <h3>{connected ? "Wallet connected" : loading ? "Connection in progress" : "Wallet not connected"}</h3>
            <p>
              {connected
                ? "Your wallet is ready to use with Fans Space."
                : loading
                  ? "Approve the request in MetaMask to continue."
                  : "Connect your MetaMask wallet to get started."}
            </p>
          </div>
        </div>

        {!connected && (
          <Button className="wallet-action" variant="success" onClick={connectWallet} disabled={loading}>
            {loading ? "Waiting for MetaMask…" : "Connect MetaMask"}
          </Button>
        )}

        {connectionStatus && <p className="wallet-message" role="status">{connectionStatus}</p>}
        {error && <p className="wallet-message wallet-message-error" role="alert">{error}</p>}

        {connected && (
          <div className="wallet-status">
            <p className="wallet-detail-label">Account</p>
            <p className="wallet-account">{account}</p>
            <p className="wallet-detail-label">Role</p>
            <p className="wallet-role">{isTeam ? "Team admin" : "Fan"}</p>
          </div>
        )}
      </section>

      <aside className="wallet-help">
        <h3>Running locally?</h3>
        <p>
          Start the local chain and deploy the contracts before connecting. In MetaMask, select the network at{" "}
          <code>http://127.0.0.1:8545</code> with Chain ID <code>1337</code>.
        </p>
        <p>If MetaMask does not open, check the extension for a pending request and make sure it is enabled in your browser.</p>
      </aside>

      {connected && (
        <Button className="wallet-reconnect" variant="outline-success" onClick={connectWallet} disabled={loading}>
          {loading ? "Reconnecting…" : "Reconnect wallet"}
        </Button>
      )}
    </div>
  );
}
