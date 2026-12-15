import tulips from "../assets/pink-tulips-gift-bag.webp";
import Nav from "./Nav.jsx";
import "./AuthLayout.css";

// Log in, Sign up, Forgot password, Reset password, and Account share this card.
// showNav adds the site navbar. Only Log in, Sign up, and Forgot password turn it on.
export default function AuthLayout({ children, showNav = false }) {
  return (
    <>
      {showNav ? <Nav /> : null}
      <div className={showNav ? "auth-page auth-page--with-nav" : "auth-page"}>
        <img
          className="auth-flowers"
          src={tulips}
          alt="Pink tulips in a polka-dot gift bag"
        />
        <div className="auth-card">{children}</div>
      </div>
    </>
  );
}
