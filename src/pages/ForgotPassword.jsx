import { useState } from "react";
import { Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout.jsx";
import { sendPasswordReset } from "../services/auth.js";
import "./auth.css";

// Same sentence whether or not that email has an account.
const SENT =
  "If that email has an account, we sent a reset link. Check your inbox.";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [fieldError, setFieldError] = useState("");
  const [formError, setFormError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setFieldError("");
    setFormError("");
    setMessage("");

    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes("@")) {
      setFieldError("Email must contain @.");
      return;
    }

    setBusy(true);
    try {
      const result = await sendPasswordReset(trimmed);
      const error = result?.error;
      // "User not found" still gets the same sentence, so the page
      // does not tell anyone which emails have accounts.
      const hidden =
        error && /not found|user_not_found/i.test(`${error.code || ""} ${error.message || ""}`);
      if (error && !hidden) {
        setFormError(error.message || "Could not send the reset email. Try again.");
        return;
      }
      setMessage(SENT);
    } catch (err) {
      setFormError(err.message || "Could not send the reset email. Try again.");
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
        {formError ? <p className="field-error">{formError}</p> : null}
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
