import Web3 from "web3";

const CONNECTION_TIMEOUT_MS = 60_000;

export default async function getWeb3() {
  if (!window.ethereum) {
    throw new Error("MetaMask was not detected. Install or enable the extension, then reload this page.");
  }

  let timeoutId;
  try {
    const accounts = await Promise.race([
      window.ethereum.request({ method: "eth_requestAccounts" }),
      new Promise((_, reject) => {
        timeoutId = window.setTimeout(
          () => reject(new Error("No response from MetaMask. Open it and approve the connection, then try again.")),
          CONNECTION_TIMEOUT_MS
        );
      }),
    ]);
    if (!Array.isArray(accounts) || accounts.length === 0) {
      throw new Error("MetaMask did not return an account. Unlock it and select an account, then try again.");
    }
  } catch (err) {
    if (err.code === 4001) {
      throw new Error("MetaMask connection was rejected. Click Connect and approve the request to continue.");
    }
    if (err.code === -32002) {
      throw new Error("A MetaMask connection request is already pending. Open MetaMask and approve or reject it.");
    }
    throw err;
  } finally {
    window.clearTimeout(timeoutId);
  }

  return new Web3(window.ethereum);
}
