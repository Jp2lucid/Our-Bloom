import { Link, useLocation } from "react-router-dom";
import SiteLayout from "../components/SiteLayout.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { ORDER_KEY } from "./Cart.jsx";
import "./OrderRecap.css";

function dollars(amount) {
  return `$${Number(amount).toFixed(2)}`;
}

// Prefer the order passed by Checkout. If the page is opened later, read the saved one.
function readOrder(fromNavigation) {
  if (fromNavigation) return fromNavigation;
  try {
    const saved = localStorage.getItem(ORDER_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export default function OrderRecap() {
  const location = useLocation();
  const { user } = useAuth();
  const order = readOrder(location.state?.order);

  return (
    <SiteLayout>
      <div className="shell recap-page">
        <h1 className="page-title">Order recap</h1>

        {!order || !order.items?.length ? (
          <p className="recap-empty">
            No order to show yet. <Link to="/gallery">See the gallery</Link>
          </p>
        ) : (
          <>
            <p className="recap-thanks">Thank you for your order.</p>
            <p className="recap-note">
              This is a class project, so no payment was taken.
            </p>
            {!user ? (
              <p className="recap-login-note">
                Log in to save orders to your account.
              </p>
            ) : null}

            <dl className="recap-meta">
              <div>
                <dt>Order number</dt>
                <dd>{order.orderNumber}</dd>
              </div>
              <div>
                <dt>Placed</dt>
                <dd>{new Date(order.placedAt).toLocaleString()}</dd>
              </div>
              {order.email ? (
                <div>
                  <dt>Email</dt>
                  <dd>{order.email}</dd>
                </div>
              ) : null}
            </dl>

            <ul className="recap-list">
              {order.items.map((item) => (
                <li className="recap-row" key={item.name}>
                  <img src={item.image} alt="" />
                  <div className="recap-info">
                    <p className="recap-name">{item.name}</p>
                    <p className="recap-detail">
                      {item.quantity} × {dollars(item.price)}
                    </p>
                  </div>
                  <p className="recap-line">{dollars(item.lineTotal)}</p>
                </li>
              ))}
            </ul>

            <div className="recap-total">
              <p>
                {order.itemCount} {order.itemCount === 1 ? "item" : "items"}
              </p>
              <p>
                Total <strong>{dollars(order.total)}</strong>
              </p>
            </div>

            <div className="recap-actions">
              <Link className="pill-button recap-shop" to="/gallery">
                Continue shopping
              </Link>
              <Link className="recap-home" to="/">
                Back home
              </Link>
            </div>
          </>
        )}
      </div>
    </SiteLayout>
  );
}
