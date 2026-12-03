import { DELIVERY_FEE, FREE_DELIVERY_OVER } from "../lib/constants";

export const lineKey = (line) => `${line.productId}|${line.size}`;

export function addItem(items, newLine, qty = 1) {
  const key = lineKey(newLine);
  const found = items.find((l) => lineKey(l) === key);
  if (found) return items.map((l) => (lineKey(l) === key ? { ...l, qty: l.qty + qty } : l));
  return [...items, { ...newLine, qty }];
}

export function setQty(items, key, qty) {
  if (qty < 1) return removeItem(items, key);
  return items.map((l) => (lineKey(l) === key ? { ...l, qty } : l));
}

export const removeItem = (items, key) => items.filter((l) => lineKey(l) !== key);
export const countItems = (items) => items.reduce((n, l) => n + l.qty, 0);
export const subtotalOf = (items) => items.reduce((sum, l) => sum + l.price * l.qty, 0);
export const deliveryFeeFor = (subtotal) => (subtotal === 0 || subtotal >= FREE_DELIVERY_OVER ? 0 : DELIVERY_FEE);