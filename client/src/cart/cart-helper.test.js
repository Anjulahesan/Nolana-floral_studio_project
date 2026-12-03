import { describe, expect, it } from "vitest";
import { addItem, countItems, deliveryFeeFor, lineKey, removeItem, setQty, subtotalOf } from "./cart-helper";

const rose = { productId: "p1", name: "Red Rose Classic", size: "Standard", price: 65 };
const roseDeluxe = { productId: "p1", name: "Red Rose Classic", size: "Deluxe", price: 85 };

describe("cart-helper", () => {
  it("adds a new line", () => {
    const cart = addItem([], rose, 2);
    expect(cart).toHaveLength(1);
    expect(cart[0].qty).toBe(2);
  });

  it("merges the same product + size, but keeps different sizes apart", () => {
    let cart = addItem([], rose);
    cart = addItem(cart, rose);
    cart = addItem(cart, roseDeluxe);
    expect(cart).toHaveLength(2);
    expect(cart[0].qty).toBe(2);
  });

  it("calculates count and subtotal", () => {
    const cart = addItem(addItem([], rose, 2), roseDeluxe, 1);
    expect(countItems(cart)).toBe(3);
    expect(subtotalOf(cart)).toBe(65 * 2 + 85);
  });

  it("removes a line when qty goes below 1", () => {
    const cart = addItem([], rose);
    expect(setQty(cart, lineKey(rose), 0)).toHaveLength(0);
    expect(removeItem(cart, lineKey(rose))).toHaveLength(0);
  });

  it("charges delivery below the free-delivery limit", () => {
    expect(deliveryFeeFor(50)).toBe(15);
    expect(deliveryFeeFor(150)).toBe(0);
    expect(deliveryFeeFor(0)).toBe(0);
  });
});