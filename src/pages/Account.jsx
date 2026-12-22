import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout.jsx";
import Nav from "../components/Nav.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { logOut } from "../services/auth.js";
import { loadOrdersForUser } from "../services/orders.js";
import "./auth.css";

function dollars(amount) {
  return `$${Number(amount).toFixed(2)}`;
}

export default function Account() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);

  async function handleLogOut() {
    setBusy(true);
    // logOut is still a TODO. It may return nothing, and that is fine.
    await logOut();
    navigate("/login");
  }

  useEffect(() => {
    if (!user) return undefined;
    let ignore = false;
    setOrdersLoading(true);
    loadOrdersForUser(user).then((saved) => {
      if (!ignore) {
        setOrders(saved);
        setOrdersLoading(false);
      }
    });
    return () => {
      ignore = true;
    };
  }, [user]);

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
      <AuthLayout roomy>
        <h1 className="auth-title">Account</h1>
        <p className="welcome">Welcome, {user.user_metadata.full_name}</p>
        <p className="account-email">{user.email}</p>
        <button className="auth-submit" type="button" onClick={handleLogOut} disabled={busy}>
          {busy ? "Logging out…" : "Log out"}
        </button>

        <section className="order-history">
          <h2>Order history</h2>
          {ordersLoading ? <p className="auth-status">Loading orders…</p> : null}
          {!ordersLoading && orders.length === 0 ? (
            <p className="order-empty">
              No orders yet. <Link to="/gallery">See the gallery</Link>
            </p>
          ) : null}
          {!ordersLoading && orders.length > 0
            ? orders.map((order) => (
                <article className="order-card" key={order.orderNumber}>
                  <header className="order-card-head">
                    <p className="order-number">{order.orderNumber}</p>
                    <p className="order-date">{new Date(order.placedAt).toLocaleString()}</p>
                    <p className="order-total">{dollars(order.total)}</p>
                  </header>
                  <ul>
                    {(order.items || []).map((item) => (
                      <li key={item.id || item.name}>
                        {item.image ? <img src={item.image} alt="" /> : null}
                        <span>
                          {item.name} × {item.quantity}
                        </span>
                        <span>{dollars(item.price * item.quantity)}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))
            : null}
        </section>
      </AuthLayout>
    </>
  );
}
