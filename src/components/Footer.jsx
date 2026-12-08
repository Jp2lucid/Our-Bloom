import tulip from "../assets/footer-orange-tulip.webp";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-panel">
        <img className="footer-bg" src={tulip} alt="" />
        <div className="footer-copy">
          <p className="footer-mark">OB.</p>
          <div className="footer-row">
            <span>Miami, FL</span>
            <a href="mailto:hello@ourblooms.com">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
