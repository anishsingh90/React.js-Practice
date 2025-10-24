import { useContext, useState, useEffect, useRef } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { FaSun, FaMoon, FaDesktop } from "react-icons/fa";
import "./Navbar.css"; // Optional: move styles here

const Navbar = () => {
  const { theme, setTheme } = useContext(ThemeContext);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef();

  const handleSelect = (value) => {
    setTheme(value);
    setOpen(false);
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="navbar">
      <div className="logo">Theme Weaver</div>
      <div className="dropdown" ref={dropdownRef}>
        <button className="dropdown-toggle" onClick={() => setOpen(!open)}>
          {theme === "light" && <FaSun />}
          {theme === "dark" && <FaMoon />}
          {theme === "system" && <FaDesktop />}
          <span className="dropdown-label">
            {theme.charAt(0).toUpperCase() + theme.slice(1)}
          </span>
        </button>
        {open && (
          <div className="dropdown-menu">
            <button onClick={() => handleSelect("light")}>
              <FaSun style={{ marginRight: "2px" }} />
            </button>
            <button onClick={() => handleSelect("dark")}>
              <FaMoon style={{ marginRight: "2px" }} />
            </button>
            <button onClick={() => handleSelect("system")}>
              <FaDesktop style={{ marginRight: "2px" }} />
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
