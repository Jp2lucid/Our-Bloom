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
          {/* count is how many bunches are in the cart. */}
          <NavLink to="/cart" onClick={closeMenu}>
            Cart ({count})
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
