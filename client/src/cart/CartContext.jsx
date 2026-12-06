import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { addItem, countItems, removeItem, setQty, subtotalOf, deliveryFeeFor } from "./cart-helper";

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

const KEY = "nolana_cart";
const load = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
};

export function CartProvider({ children }) {
  const [items, setItems] = useState(load);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items));
  }, [items]);

  const add = useCallback((line, qty = 1) => setItems((cur) => addItem(cur, line, qty)), []);
  const update = useCallback((key, qty) => setItems((cur) => setQty(cur, key, qty)), []);
  const remove = useCallback((key) => setItems((cur) => removeItem(cur, key)), []);
  const clear = useCallback(() => setItems([]), []);

  const value = useMemo(() => {
    const subtotal = subtotalOf(items);
    const deliveryFee = deliveryFeeFor(subtotal);
    return { items, add, update, remove, clear, count: countItems(items), subtotal, deliveryFee, total: subtotal + deliveryFee };
  }, [items, add, update, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}