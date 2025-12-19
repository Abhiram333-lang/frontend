import { NavLink } from "react-router-dom";
import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav-wrapper">
      {/* LEFT */}
      <div className="nav-left">
        <NavLink to="/class" className="nav-link">
          Classes
        </NavLink>

        <NavLink to="/about" className="nav-link">
          About
        </NavLink>

        <span className="nav-text">
          224 Nostrand Ave, Brooklyn, NY
        </span>
      </div>

      {/* RIGHT */}
      <div className="nav-right">
        <span className="brand">Movement Studios.</span>

        {/* Mobile Menu Icon */}
        <div
          className="menu-icon"
          onClick={() => setOpen(!open)}
        >
          ☰
        </div>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="mobile-menu">
          <NavLink to="/class" onClick={() => setOpen(false)}>
            Classes
          </NavLink>
          <NavLink to="/about" onClick={() => setOpen(false)}>
            About
          </NavLink>
        </div>
      )}
    </nav>
  );
}
