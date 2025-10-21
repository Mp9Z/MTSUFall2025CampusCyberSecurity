// src/authState.js
const KEY = "auth_user";

export function getUser() {
  try { return JSON.parse(localStorage.getItem(KEY) || "null"); }
  catch { return null; }
}
export function isLoggedIn() {
  return !!getUser();
}
export function saveLogin(user) {
  localStorage.setItem(KEY, JSON.stringify(user));
  window.dispatchEvent(new Event("auth-changed")); // notify listeners (Header)
}
export function clearLogin() {
  localStorage.removeItem(KEY);
  window.dispatchEvent(new Event("auth-changed"));
}
