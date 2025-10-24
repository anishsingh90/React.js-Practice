import React, { useState, useEffect } from "react";
import { FaWallet, FaNetworkWired, FaInfoCircle, FaBell } from "react-icons/fa";
import Web3 from "web3";
import "./WalletStatus.css";

const WalletStatus = () => {
  const [account, setAccount] = useState(null);
  const [networkId, setNetworkId] = useState(null);

  // Separate toggle states for alerts
  const [accountAlertsEnabled, setAccountAlertsEnabled] = useState(true);
  const [networkAlertsEnabled, setNetworkAlertsEnabled] = useState(true);

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });
        setAccount(accounts[0]);

        const web3 = new Web3(window.ethereum);
        const netId = await web3.eth.net.getId();
        setNetworkId(netId);
      } catch (error) {
        console.error("User denied account access");
      }
    } else {
      alert("Please install MetaMask to connect your wallet!");
    }
  };

  const disconnectWallet = () => {
    setAccount(null);
    setNetworkId(null);
  };

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on("accountsChanged", (accounts) => {
        setAccount(accounts.length ? accounts[0] : null);
      });

      window.ethereum.on("chainChanged", (chainId) => {
        setNetworkId(parseInt(chainId, 16));
      });
    }

    return () => {
      if (window.ethereum.removeListener) {
        window.ethereum.removeListener("accountsChanged", () => {});
        window.ethereum.removeListener("chainChanged", () => {});
      }
    };
  }, []);

  return (
    <div className="wallet-status-container">
      <div className="wallet-header">
        <FaWallet size={24} style={{ marginRight: "10px" }} />
        <h2
          style={{
            fontSize: account ? "1.8rem" : "1.5rem",
            fontWeight: "bold",
          }}
        >
          {account ? "Wallet Connected" : "Connect Your Wallet"}
        </h2>
      </div>

      <p className="wallet-description">
        {account
          ? "Your wallet is active and we're monitoring for changes."
          : "Connect your Web3 wallet to start monitoring for changes."}
      </p>

      {!account && (
        <button className="wallet-button" onClick={connectWallet}>
          <FaWallet size={18} style={{ marginRight: "8px" }} />
          Connect Wallet
        </button>
      )}

      {account && (
        <>
          {/* Account Box */}
          <div className="info-box">
            <div className="info-header">
              <FaWallet style={{ marginRight: "8px" }} />
              <span>Account</span>
            </div>
            <p className="info-content">{account}</p>
          </div>

          {/* Network Box */}
          <div className="info-box">
            <div className="info-header">
              <FaNetworkWired style={{ marginRight: "8px" }} />
              <span>Network</span>
            </div>
            <p className="info-content">Network ID: {networkId}</p>
          </div>

          {/* Divider Line */}
          <hr className="divider" />

          {/* Alert Settings Heading */}
          <h3 className="alert-heading">
            <FaBell style={{ marginRight: "8px", color: "#ff007f" }} />
            Alert Settings
          </h3>

          {/* Account Change Alerts */}
          <div className="info-box">
            <div className="info-header">
              <FaInfoCircle style={{ marginRight: "8px" }} />
              <span>Account Change Alerts</span>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={accountAlertsEnabled}
                  onChange={() =>
                    setAccountAlertsEnabled(!accountAlertsEnabled)
                  }
                />
                <span className="slider round"></span>
              </label>
            </div>
            <p className="info-content">
              Show a notification when you switch accounts.
            </p>
          </div>

          {/* Network Change Alerts */}
          <div className="info-box">
            <div className="info-header">
              <FaInfoCircle style={{ marginRight: "8px" }} />
              <span>Network Change Alerts</span>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={networkAlertsEnabled}
                  onChange={() =>
                    setNetworkAlertsEnabled(!networkAlertsEnabled)
                  }
                />
                <span className="slider round"></span>
              </label>
            </div>
            <p className="info-content">
              Show a notification when you switch networks.
            </p>
          </div>

          {/* Disconnect Button */}
          <button
            className="wallet-button disconnect-button"
            onClick={disconnectWallet}
          >
            <FaWallet size={18} style={{ marginRight: "8px" }} />
            Disconnect Wallet
          </button>
        </>
      )}
    </div>
  );
};

export default WalletStatus;
