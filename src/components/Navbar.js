import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { Link } from "react-router-dom";
import logo from "../assets/logo.svg";

const LINKS = [
  { text: "Find Restaurants", to: "/#find" },
  { text: "Locations", to: "/#find" },
  { text: "Reservations", to: "/#reservations" },
  { text: "Special Menus", to: "/#offers" },
  { text: "News", to: "/#news" },
  { text: "FAQs", to: "/#faqs" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="header">
      <p className="top-bar">
        Skip the queue. Reserve a table at your favorite restaurant in a few
        clicks.
      </p>
      <div className="navbar container">
        <Link to="/" onClick={closeMenu}>
          <img src={logo} alt="Restaurant home" className="logo" />
        </Link>
        <button
          type="button"
          className="menu-button"
          aria-expanded={isMenuOpen}
          aria-controls="main-menu"
          aria-label="Menu"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
        <nav
          id="main-menu"
          className={isMenuOpen ? "nav-links open" : "nav-links"}
          aria-label="Main"
        >
          {LINKS.map(({ text, to }) => (
            <Link key={text} to={to} onClick={closeMenu}>
              {text}
            </Link>
          ))}
          <Link to="/my-bookings" className="button" onClick={closeMenu}>
            My Bookings
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
