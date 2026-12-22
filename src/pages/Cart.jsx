import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import SiteLayout from "../components/SiteLayout.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import { saveOrderForUser } from "../services/orders.js";
import "./Cart.css";

// The recap page reads this saved order if someone refreshes or comes back later.
export const ORDER_KEY = "our-blooms-last-order";

// Show 55 as $55.00 so the total is easy to read.
function dollars(amount) {
  return `$${Number(amount).toFixed(2)}`;
}

export default function Cart() {
  const { items, increase, decrease, remove, clear, count, total } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);

  async function checkout() {
    // Copy the cart before we empty it, so the recap still knows what was ordered.
    const now = new Date();
    const order = {
      orderNumber: "OB-" + now.getTime(),
      placedAt: now.toISOString(),
      email: user?.email || "",
      items: items.map((item) => ({
        image: item.image,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        lineTotal: item.price * item.quantity,
      })),
      itemCount: count,
      total,
    };
    localStorage.setItem(ORDER_KEY, JSON.stringify(order));

    // A signed-in shopper also gets this order on their account.
    if (user) {
      setSaving(true);
      try {
        await saveOrderForUser(user, order);
      } catch {
        // The recap still works from the saved copy if the account save fails.
      }
      setSaving(false);
    }

    clear();
    // state carries the same order, so the next page can show it right away.
    navigate("/order-recap", { state: { order } });
  }

  return (
    <SiteLayout>
      <div className="shell cart-page">
        <h1 className="page-title">Cart</h1>

        {items.length === 0 ? (
          <p className="cart-empty">
            Your cart is empty. <Link to="/gallery">See the gallery</Link>
          </p>
        ) : (
          <>
            <ul className="cart-list">
              {items.map((item) => (
                <li className="cart-row" key={item.name}>
                  <img src={item.image} alt="" />
                  <div className="cart-info">
                    <p className="cart-name">{item.name}</p>
                    <p className="cart-each">{dollars(item.price)} each</p>
                    <div className="cart-qty">
                      <button type="button" onClick={() => decrease(item.name)} aria-label="Decrease quantity">
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button type="button" onClick={() => increase(item.name)} aria-label="Increase quantity">
                        +
                      </button>
                    </div>
                    <button className="cart-remove" type="button" onClick={() => remove(item.name)}>
                      Remove
                    </button>
                  </div>
                  <p className="cart-line-total">{dollars(item.price * item.quantity)}</p>
                </li>
              ))}
            </ul>

            <div className="cart-summary">
              <p>
                Subtotal <strong>{dollars(total)}</strong>
              </p>
              <button
                className="pill-button cart-checkout"
                type="button"
                onClick={checkout}
                disabled={saving}
              >
                {saving ? "Saving…" : "Checkout"}
              </button>
            </div>
          </>
        )}
      </div>
    </SiteLayout>
  );
}
