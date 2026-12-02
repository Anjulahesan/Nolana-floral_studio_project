import { request } from "../lib/api-client";

export const signup = (data) => 
    request("/auth/register", { method: "POST", body: data });

export const signin = (email, password) => 
    request("/auth/login", { method: "POST", body: { email, password } });

export const getMe = () => 
    request("/auth/me");

export const changePassword = (currentPassword, newPassword) =>
  request("/auth/password", { method: "PATCH", body: { currentPassword, newPassword } });
