import tulips from "../assets/pink-tulips-gift-bag.webp";
import Nav from "./Nav.jsx";
import "./AuthLayout.css";

// Log in, Sign up, Forgot password, Reset password, and Account share this card.
// showNav adds the site navbar. Only Log in, Sign up, and Forgot password turn it on.
export default function AuthLayout({ children, showNav = false, roomy = false }) {
  const pageClass = [
    "auth-page",
    showNav ? "auth-page--with-nav" : "",
    roomy ? "auth-page--roomy" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      {showNav ? <Nav /> : null}
      <div className={pageClass}>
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
