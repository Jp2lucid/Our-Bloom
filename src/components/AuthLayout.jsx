import tulips from "../assets/pink-tulips-gift-bag.webp";
import "./AuthLayout.css";

// Log in, Sign up, Forgot password, Reset password, and Account share this card.
export default function AuthLayout({ children }) {
  return (
    <div className="auth-page">
      <img
        className="auth-flowers"
        src={tulips}
        alt="Pink tulips in a polka-dot gift bag"
      />
      <div className="auth-card">{children}</div>
    </div>
  );
}
