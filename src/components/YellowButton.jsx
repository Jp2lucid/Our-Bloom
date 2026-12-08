import { Link } from "react-router-dom";
import dot from "../assets/button-dot.svg";
import "./YellowButton.css";

// Props are inputs passed in like HTML attributes.
// <YellowButton to="/about">About us</YellowButton>
// gives this function `to` (where it goes) and `children` (the words inside).
export default function YellowButton({ to, children }) {
  const content = (
    <>
      <img src={dot} alt="" width="4" height="4" />
      <span>{children}</span>
    </>
  );

  // A link that starts with # stays on this page (the contact footer).
  if (to.startsWith("#")) {
    return (
      <a className="yellow-button" href={to}>
        {content}
      </a>
    );
  }

  return (
    <Link className="yellow-button" to={to}>
      {content}
    </Link>
  );
}
