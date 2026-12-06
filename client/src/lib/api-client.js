import { getToken, clearAuth } from "../auth/auth-helper";

export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

export class ApiError extends Error {
  constructor(message, status, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

export async function request(path, { method = "GET", body, signal } = {}) {
  const headers = { "Content-Type": "application/json" };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal,
    });
  } catch (err) {
    if (err.name === "AbortError") throw err;
    throw new ApiError("Cannot reach the server. Is the API running?", 0);
  }

  if (res.status === 204) return null;

  let data = null;
  try {
    data = await res.json();
  } catch {
    
  }

  if (!res.ok) {
    // Expired or invalid token - UI shows the signed-out state
    if (res.status === 401 && token) clearAuth();
    throw new ApiError(data?.error || `Request failed (${res.status})`, res.status, data?.details);
  }
  return data;
}

// Convert an ApiError into one readable line
export function errorText(err) {
  if (!err) return "";
  if (err.details) return `${err.message}: ${Object.values(err.details).join(", ")}`;
  return err.message || "Something went wrong";
}
