import { request } from "../lib/api-client";

export function listOrders(params = {}) {
  const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v)).toString();
  return request(`/orders${qs ? `?${qs}` : ""}`);
}
export const getOrder = (id) => request(`/orders/${id}`);
export const createOrder = (data) => request("/orders", { method: "POST", body: data });
export const updateOrder = (id, data) => request(`/orders/${id}`, { method: "PATCH", body: data });
export const cancelOrder = (id) => request(`/orders/${id}/cancel`, { method: "PATCH" });
export const updateOrderStatus = (id, status) => request(`/orders/${id}/status`, { method: "PATCH", body: { status } });
export const deleteOrder = (id) => request(`/orders/${id}`, { method: "DELETE" });
export const topProducts = (limit = 5) => request(`/orders/reports/top-products?limit=${limit}`);