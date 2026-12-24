import { useState } from "react";
import { NavLink } from "react-router-dom";
import "../styles/Header.css";

function Header() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (

    <header className="header">

      <div className="nav-container">

        <NavLink to="/" className="logo">

          Explore<span>India</span>

        </NavLink>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >

          ☰

        </button>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>

          <NavLink to="/" end onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>

          <NavLink
            to="/destinations"
            onClick={() => setMenuOpen(false)}
          >
            Destinations
          </NavLink>

          <NavLink
            to="/packages"
            onClick={() => setMenuOpen(false)}
          >
            Tour Packages
          </NavLink>

          <NavLink
            to="/favorites"
            onClick={() => setMenuOpen(false)}
          >
            Favorites
          </NavLink>

          <NavLink
            to="/about"
            onClick={() => setMenuOpen(false)}
          >
            About Us
          </NavLink>

          <NavLink
            to="/contact"
            onClick={() => setMenuOpen(false)}
          >
            Contact Us
          </NavLink>

        </nav>

      </div>

    </header>

  );

}

export default Header;