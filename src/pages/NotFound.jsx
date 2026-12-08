import { Link } from "react-router-dom";
import SiteLayout from "../components/SiteLayout.jsx";
import "./auth.css";

export default function NotFound() {
  return (
    <SiteLayout>
      <div className="shell not-found">
        <h1 className="page-title">Page not found</h1>
        <p>That address isn’t on the Our Blooms site.</p>
        <Link className="back-link" to="/">
          Back to home
        </Link>
      </div>
    </SiteLayout>
  );
}
