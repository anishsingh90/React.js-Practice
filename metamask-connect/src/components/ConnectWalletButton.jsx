import React, { useState } from "react";
import "../styles/ConnectWalletButton.css";

const ConnectWalletButton = () => {
  const [walletAddress, setWalletAddress] = useState("");
  const [showDisconnect, setShowDisconnect] = useState(false);

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });
        setWalletAddress(accounts[0]);
      } catch (error) {
        console.error("Connection failed:", error);
      }
    } else {
      alert("MetaMask not detected. Please install MetaMask.");
    }
  };

  const disconnectWallet = () => {
    setWalletAddress("");
    setShowDisconnect(false);
  };

  return (
    <div
      className="wallet-button-container"
      onMouseEnter={() => setShowDisconnect(true)}
      onMouseLeave={() => setShowDisconnect(false)}
    >
      <button className="connect-button" onClick={connectWallet}>
        {walletAddress
          ? `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`
          : "Connect Wallet"}
      </button>

      {walletAddress && showDisconnect && (
        <div className="disconnect-popup" onClick={disconnectWallet}>
          Disconnect
        </div>
      )}
    </div>
  );
};

export default ConnectWalletButton;
