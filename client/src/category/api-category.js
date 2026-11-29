import { request } from "../lib/api-client";

export const listCategories = () => request("/categories");
export const getCategory = (id) => request(`/categories/${id}`);
export const createCategory = (data) => request("/categories", { method: "POST", body: data });
export const updateCategory = (id, data) => request(`/categories/${id}`, { method: "PATCH", body: data });
export const deleteCategory = (id) => request(`/categories/${id}`, { method: "DELETE" });