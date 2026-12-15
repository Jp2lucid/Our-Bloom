import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout.jsx";
import PasswordField from "../components/PasswordField.jsx";
import { logIn } from "../services/auth.js";
import "./auth.css";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldError, setFieldError] = useState("");
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setFieldError("");
    setFormError("");

    if (!email.trim() || !password) {
      setFieldError("Please enter your email and password.");
      return;
    }

    setBusy(true);
    try {
      // logIn is still a TODO, so it may return nothing. ?. avoids a crash.
      const result = await logIn(email.trim(), password);
      const error = result?.error;
      if (error) {
        setFormError("Incorrect email or password");
        return;
      }
      navigate("/account");
    } catch {
      setFormError("Incorrect email or password");
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthLayout showNav>
      <h1 className="auth-title">Log in</h1>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <label className="field-label" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          className="pill-input"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <PasswordField
          id="password"
          label="Password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        {fieldError ? <p className="field-error">{fieldError}</p> : null}
        {formError ? <p className="field-error">{formError}</p> : null}

        <button className="auth-submit" type="submit" disabled={busy}>
          {busy ? "Logging in…" : "Log in"}
        </button>
      </form>

      <p className="auth-links">
        <Link to="/forgot-password">Forgot your password?</Link>
      </p>
      <p className="auth-links">
        New here? <Link to="/signup">Sign up</Link>
      </p>
    </AuthLayout>
  );
}
