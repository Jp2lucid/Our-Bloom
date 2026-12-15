import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout.jsx";
import PasswordField from "../components/PasswordField.jsx";
import { signUp } from "../services/auth.js";
import "./auth.css";

export default function Signup() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [fieldError, setFieldError] = useState("");
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setFieldError("");
    setFormError("");

    if (!fullName.trim()) {
      setFieldError("Please enter your full name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setFieldError("Email must contain @.");
      return;
    }
    if (password.length < 8) {
      setFieldError("Password must be at least 8 characters");
      return;
    }
    if (!confirm) {
      setFieldError("Please confirm your password.");
      return;
    }
    if (password !== confirm) {
      setFieldError("Passwords do not match");
      return;
    }

    setBusy(true);
    try {
      // signUp returns { data, error }. The ?. is safe if a function
      // returns nothing while its TODO is unfinished.
      const result = await signUp(fullName.trim(), email.trim(), password);
      const error = result?.error;
      if (error) {
        setFormError(error.message);
        return;
      }
      navigate("/account");
    } catch (err) {
      setFormError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthLayout showNav>
      <h1 className="auth-title">Sign up now</h1>
      <p className="auth-subtitle">Create a free account</p>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <label className="field-label" htmlFor="full-name">
          Full name
        </label>
        <input
          id="full-name"
          className="pill-input"
          type="text"
          autoComplete="name"
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
        />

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
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <PasswordField
          id="confirm"
          label="Confirm password"
          autoComplete="new-password"
          value={confirm}
          onChange={(event) => setConfirm(event.target.value)}
        />

        {fieldError ? <p className="field-error">{fieldError}</p> : null}
        {formError ? <p className="field-error">{formError}</p> : null}

        <button className="auth-submit" type="submit" disabled={busy}>
          {busy ? "Creating account…" : "Sign up"}
        </button>
      </form>

      <p className="auth-links">
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </AuthLayout>
  );
}
