// api.js
const API_BASE = "https://gu99bp-95-24-146-209.ru.tuna.am";

const api = async (endpoint, options = {}) => {
  const token = localStorage.getItem("auth_token"); // если есть токен
  const headers = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`HTTP ${res.status}: ${errorText}`);
  }

  return res.json();
};

export default api;
