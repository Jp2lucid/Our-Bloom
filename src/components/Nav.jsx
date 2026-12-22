import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import { logOut } from "../services/auth.js";
import "./Nav.css";

// The same bar on Home, About, Gallery, and Account.
export default function Nav() {
  const { user } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();
  // useState stores a value that can change, then re-draws this component.
  // `menuOpen` is true while the small-screen menu is showing.
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  async function handleLogOut() {
    closeMenu();
    await logOut();
    navigate("/login");
  }

  return (
    <header className="nav">
      <div className="nav-inner">
        <NavLink className="nav-brand" to="/" end onClick={closeMenu}>
          Our Blooms
        </NavLink>

        <button
          className="nav-toggle"
          type="button"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <nav className={menuOpen ? "nav-links is-open" : "nav-links"}>
          <NavLink to="/gallery" onClick={closeMenu}>
            Gallery
          </NavLink>
          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>
          {/* Contact stays on this page and scrolls to the footer. */}
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>
          {/* The icon replaces the word Cart. The badge shows how many items are in the bag. */}
          <NavLink
            className="nav-cart"
            to="/cart"
            onClick={closeMenu}
            title="Cart"
            aria-label={count === 1 ? "Cart, 1 item" : `Cart, ${count} items`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M4 5h2.2l1.3 9.2a1.5 1.5 0 0 0 1.5 1.3h8.4a1.5 1.5 0 0 0 1.5-1.2L20.5 8H7"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="10" cy="19" r="1.3" fill="currentColor" />
              <circle cx="17" cy="19" r="1.3" fill="currentColor" />
            </svg>
            {count > 0 ? <span className="nav-cart-badge">{count}</span> : null}
          </NavLink>
          {user ? (
            <>
              <NavLink to="/account" onClick={closeMenu}>
                Account
              </NavLink>
              <button type="button" onClick={handleLogOut}>
                Log out
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" onClick={closeMenu}>
                Log in
              </NavLink>
              <NavLink to="/signup" onClick={closeMenu}>
                Sign up
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
