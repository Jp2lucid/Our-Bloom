import { useState } from "react";
import { Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout.jsx";
import { sendPasswordReset } from "../services/auth.js";
import "./auth.css";

const NEUTRAL = "If an account exists for that email, we sent a reset link.";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [fieldError, setFieldError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setFieldError("");
    setMessage("");

    if (!email.trim()) {
      setFieldError("Please enter your email.");
      return;
    }

    setBusy(true);
    try {
      // Same sentence on success and on error, so we don't reveal who has an account.
      await sendPasswordReset(email.trim());
      setMessage(NEUTRAL);
    } catch {
      setMessage(NEUTRAL);
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthLayout showNav>
      <h1 className="auth-title">Forgot password?</h1>
      <p className="auth-subtitle">
        Enter the email address you’d like your reset link sent to.
      </p>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <label className="field-label" htmlFor="reset-email">
          Email
        </label>
        <input
          id="reset-email"
          className="pill-input"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        {fieldError ? <p className="field-error">{fieldError}</p> : null}
        {message ? <p className="form-success">{message}</p> : null}

        <button className="auth-submit" type="submit" disabled={busy}>
          {busy ? "Sending…" : "Send reset link"}
        </button>
      </form>

      <Link className="back-link" to="/login">
        Back to log in
      </Link>
    </AuthLayout>
  );
}
