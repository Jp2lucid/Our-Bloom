import { useState } from "react";
import { Link } from "react-router-dom";
import SiteLayout from "../components/SiteLayout.jsx";
import { useCart } from "../context/CartContext.jsx";
import "./Cart.css";

// Show 55 as $55.00 so the total is easy to read.
function dollars(amount) {
  return `$${Number(amount).toFixed(2)}`;
}

export default function Cart() {
  const { items, increase, decrease, remove, clear, total } = useCart();
  const [thanks, setThanks] = useState(false);

  function checkout() {
    // This class project does not take a real payment. We only say thanks.
    clear();
    setThanks(true);
  }

  return (
    <SiteLayout>
      <div className="shell cart-page">
        <h1 className="page-title">Cart</h1>

        {thanks ? (
          <p className="cart-thanks">
            Thanks! This is a class project, so no payment was taken.
          </p>
        ) : null}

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
              <button className="pill-button cart-checkout" type="button" onClick={checkout}>
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </SiteLayout>
  );
}
