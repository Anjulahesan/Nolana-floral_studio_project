export const money = (n) =>
  new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" }).format(Number(n) || 0);

export const shortDate = (d) =>
  d ? new Date(d).toLocaleDateString("en-CA", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" }) : "-";

// Out for delivery
export const statusLabel = (s = "") => {
  const t = s.replace(/_/g, " ");
  return t.charAt(0).toUpperCase() + t.slice(1);
};

export const statusColor = (s) =>
  ({ pending: "warning", preparing: "info", out_for_delivery: "secondary", delivered: "success", cancelled: "default" }[s] || "default");

// Lowest price of a product
export const fromPrice = (product) =>
  product?.sizes?.length ? Math.min(...product.sizes.map((s) => s.price)) : 0;

// YYYY-MM-DD - min date for deliveries
export const tomorrowISO = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
};
