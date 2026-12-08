import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout.jsx";
import Nav from "../components/Nav.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { logOut } from "../services/auth.js";
import "./auth.css";

export default function Account() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);

  async function handleLogOut() {
    setBusy(true);
    // logOut is still a TODO. It may return nothing, and that is fine.
    await logOut();
    navigate("/login");
  }

  if (loading) {
    return (
      <>
        <Nav />
        <AuthLayout>
          <p className="auth-status">Loading…</p>
        </AuthLayout>
      </>
    );
  }

  if (!user) return <Navigate to="/login" replace />;

  return (
    <>
      <Nav />
      <AuthLayout>
        <h1 className="auth-title">Account</h1>
        <p className="welcome">Welcome, {user.user_metadata.full_name}</p>
        <p className="account-email">{user.email}</p>
        <button className="auth-submit" type="button" onClick={handleLogOut} disabled={busy}>
          {busy ? "Logging out…" : "Log out"}
        </button>
      </AuthLayout>
    </>
  );
}
