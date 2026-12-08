import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout.jsx";
import PasswordField from "../components/PasswordField.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { updatePassword } from "../services/auth.js";
import "./auth.css";

export default function ResetPassword() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [fieldError, setFieldError] = useState("");
  const [formError, setFormError] = useState("");
  const [updated, setUpdated] = useState(false);
  const [busy, setBusy] = useState(false);

  // After a successful update, wait about 2 seconds, then go to log in.
  useEffect(() => {
    if (!updated) return undefined;
    const timer = setTimeout(() => navigate("/login"), 2000);
    return () => clearTimeout(timer);
  }, [updated, navigate]);

  async function handleSubmit(event) {
    event.preventDefault();
    setFieldError("");
    setFormError("");

    if (password.length < 8) {
      setFieldError("Password must be at least 8 characters");
      return;
    }
    if (password !== confirm) {
      setFieldError("Passwords do not match");
      return;
    }

    setBusy(true);
    try {
      // updatePassword is still a TODO, so it may return nothing.
      const result = await updatePassword(password);
      const error = result?.error;
      if (error) {
        setFormError(error.message);
        return;
      }
      setUpdated(true);
    } catch (err) {
      setFormError(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (loading) {
    return (
      <AuthLayout>
        <p className="auth-status">Loading…</p>
      </AuthLayout>
    );
  }

  // The reset email signs the person in for a moment. No user means the link is bad.
  if (!user) {
    return (
      <AuthLayout>
        <h1 className="auth-title">Reset password</h1>
        <p className="auth-status">This link is invalid or has expired</p>
        <Link className="back-link" to="/forgot-password">
          Request a new link
        </Link>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <h1 className="auth-title">Reset password</h1>
      <p className="auth-subtitle">Choose a new password.</p>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <PasswordField
          id="new-password"
          label="New password"
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <PasswordField
          id="confirm-password"
          label="Confirm new password"
          autoComplete="new-password"
          value={confirm}
          onChange={(event) => setConfirm(event.target.value)}
        />

        {fieldError ? <p className="field-error">{fieldError}</p> : null}
        {formError ? <p className="field-error">{formError}</p> : null}
        {updated ? <p className="form-success">Password updated</p> : null}

        <button className="auth-submit" type="submit" disabled={busy || updated}>
          {busy ? "Updating…" : "Update password"}
        </button>
      </form>
    </AuthLayout>
  );
}
