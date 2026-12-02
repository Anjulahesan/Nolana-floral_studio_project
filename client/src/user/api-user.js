import { request } from "../lib/api-client";

export const listUsers = (role) => 
    request(`/users${role ? `?role=${role}` : ""}`); // admin

export const getUser = (id) => 
    request(`/users/${id}`);

export const createUser = (data) => 
    request("/users", { method: "POST", body: data }); // admin

export const updateUser = (id, data) => 
    request(`/users/${id}`, { method: "PATCH", body: data });

export const deleteUser = (id) => 
    request(`/users/${id}`, { method: "DELETE" });

export const addContact = (id, contact) => 
    request(`/users/${id}/contacts`, { method: "POST", body: contact });

export const removeContact = (id, contactId) => 
    request(`/users/${id}/contacts/${contactId}`, { method: "DELETE" });