// Keeps the JWT + user in localStorage so the user stays signed in after a refresh.
const KEY = "nolana_auth";

export function getAuth() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || null;
  } catch {
    return null;
  }
}
export const getToken = () => getAuth()?.token || null;
export const setAuth = (auth) => localStorage.setItem(KEY, JSON.stringify(auth));
export const clearAuth = () => localStorage.removeItem(KEY);
