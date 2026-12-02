// Values match with the backend models
export const ORDER_STATUSES = ["pending", "preparing", "out_for_delivery", "delivered", "cancelled"];
export const PAYMENT_METHODS = [
  { value: "cash", label: "Cash on delivery" },
  { value: "card", label: "Credit / debit card" },
  { value: "bank_transfer", label: "Bank transfer" },
];
export const CONTACT_TYPES = ["mobile", "phone", "email", "whatsapp"];
export const TIME_SLOTS = ["10:00-12:00", "12:00-14:00", "14:00-16:00", "16:00-18:00"];

// Delivery fee rules
export const DELIVERY_FEE = 15;
export const FREE_DELIVERY_OVER = 150;
