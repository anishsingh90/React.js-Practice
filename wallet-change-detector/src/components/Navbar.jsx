import React from "react";
import "./Navbar.css";
import { FaGithub } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h2>Web3 Watchdog</h2>
      </div>
      <div className="navbar-right">
        <a
          href="https://github.com/anishsingh90"
          target="_blank"
          rel="noopener noreferrer"
          className="github-icon"
        >
          <FaGithub size={28} />
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
