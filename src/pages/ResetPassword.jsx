import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout.jsx";
import PasswordField from "../components/PasswordField.jsx";
import { updatePassword } from "../services/auth.js";
import { supabase } from "../supabaseClient.js";
import "./auth.css";

// This page does not use the full site menu. These two links sit where that bar would be.
function ResetBar() {
  return (
    <header className="reset-bar">
      <div className="reset-bar-inner">
        <Link to="/">Home</Link>
        <Link to="/login">Back to log in</Link>
      </div>
    </header>
  );
}

export default function ResetPassword() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [fieldError, setFieldError] = useState("");
  const [formError, setFormError] = useState("");
  const [updated, setUpdated] = useState(false);
  const [busy, setBusy] = useState(false);
  // checking: still reading the link. canReset: the link signed them in.
  const [checking, setChecking] = useState(true);
  const [canReset, setCanReset] = useState(false);

  useEffect(() => {
    let ignore = false;

    // The email link puts a one-time session in the address bar.
    // Supabase reads it and sends PASSWORD_RECOVERY when the link is good.
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (ignore) return;
      if (event === "PASSWORD_RECOVERY" || (event === "SIGNED_IN" && session)) {
        setCanReset(true);
        setChecking(false);
      }
    });

    supabase.auth.getSession().then(({ data }) => {
      if (ignore) return;
      if (data.session) setCanReset(true);
      setChecking(false);
    });

    return () => {
      ignore = true;
      subscription.unsubscribe();
    };
  }, []);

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

    if (password.length < 6) {
      setFieldError("Password must be at least 6 characters");
      return;
    }
    if (password !== confirm) {
      setFieldError("Passwords do not match");
      return;
    }

    setBusy(true);
    try {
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

  let page;
  if (checking) {
    page = (
      <AuthLayout>
        <p className="auth-status">Loading…</p>
      </AuthLayout>
    );
  } else if (!canReset) {
    page = (
      <AuthLayout>
        <h1 className="auth-title">Reset password</h1>
        <p className="auth-status">This link is invalid or has expired</p>
        <Link className="back-link" to="/forgot-password">
          Request a new link
        </Link>
      </AuthLayout>
    );
  } else {
    page = (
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

  return (
    <div className="reset-screen">
      <ResetBar />
      {page}
    </div>
  );
}
