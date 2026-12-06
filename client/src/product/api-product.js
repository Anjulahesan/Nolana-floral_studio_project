import { request } from "../lib/api-client";


export function listProducts(params = {}) {
  const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== undefined && v !== "" && v !== null)).toString();
  return request(`/products${qs ? `?${qs}` : ""}`);
}
export const getProduct = (id) => request(`/products/${id}`);
export const createProduct = (data) => request("/products", { method: "POST", body: data });
export const updateProduct = (id, data) => request(`/products/${id}`, { method: "PATCH", body: data });
export const deleteProduct = (id) => request(`/products/${id}`, { method: "DELETE" });
