import { useState } from "react";
import "../styles/style.css";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <div className="navbar">
      
      {/* LEFT LOGO */}
      <div className="logo">GRINOZA</div>

      {/* RIGHT LINKS */}
      <div className={`nav-links ${open ? "active" : ""}`}>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#mission">Mission</a>
        <a href="#marketing">Marketing</a>
        <a href="#organization">Organization</a>
        <a href="#philosophy">Philosophy</a>
        <a href="#contact">Contact</a>
      </div>

      {/* RIGHT MENU BUTTON */}
      <div className="menu" onClick={() => setOpen(!open)}>
        ☰
      </div>

    </div>
  );
}

export default Navbar;