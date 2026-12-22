import { createContext, useContext, useEffect, useState } from "react";

// CartContext shares the shopping bag with every page.
// Call useCart() to add flowers, change quantities, or read the total.
const CartContext = createContext(null);
const STORAGE_KEY = "our-blooms-cart";

// "$55/Bunch" becomes 55. If the price is not a number, we use 0.
export function priceFrom(price) {
  const match = String(price).replace(/,/g, "").match(/(\d+(\.\d+)?)/);
  return match ? Number(match[1]) : 0;
}

function readSavedCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) => item && item.name && Number.isFinite(Number(item.price)) && item.quantity > 0
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readSavedCart);

  // Write the cart down so a refresh does not empty it.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  function add(product) {
    const price = priceFrom(product.price);
    setItems((current) => {
      const found = current.find((item) => item.name === product.name);
      if (found) {
        return current.map((item) =>
          item.name === product.name ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...current,
        {
          name: product.name,
          price,
          image: product.image,
          quantity: 1,
        },
      ];
    });
  }

  function remove(name) {
    setItems((current) => current.filter((item) => item.name !== name));
  }

  function increase(name) {
    setItems((current) =>
      current.map((item) =>
        item.name === name ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  function decrease(name) {
    setItems((current) =>
      current.map((item) =>
        item.name === name && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  }

  function clear() {
    setItems([]);
  }

  // count is how many bunches are in the bag, not how many different names.
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items, add, remove, increase, decrease, clear, count, total }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
