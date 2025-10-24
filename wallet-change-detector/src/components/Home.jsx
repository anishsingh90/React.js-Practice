import React from "react";
import "./Home.css";
import WalletStatus from "./WalletStatus";

function Home() {
  return (
    <div className="home-container">
      <h1>Real-time Web3 Wallet Monitoring</h1>
      <p>
        Stay in the loop. Web3 Watchdog instantly detects and alerts you to
        wallet account and network changes
      </p>
      <WalletStatus />
    </div>
  );
}

export default Home;
