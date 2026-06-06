const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const getToken = () => localStorage.getItem("token");

const request = async (endpoint, options = {}) => {
  const token = getToken();
  const headers = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };
  
  const res = await fetch(`${API_URL}${endpoint}`, { ...options, headers });
  
  // Manejar token expirado
  if (res.status === 401) {
    localStorage.removeItem("token");
    // Redirigir solo si estamos en el navegador
    if (typeof window !== "undefined") {
      window.location.href = "/auth";
    }
    throw new Error("Sesión expirada. Inicia sesión nuevamente.");
  }
  
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: "Error en la petición" }));
    throw new Error(err.error || "Error en la petición");
  }
  
  return res.json();
};

export const apiClient = {
  get: (endpoint) => request(endpoint),
  post: (endpoint, body) => request(endpoint, { method: "POST", body: JSON.stringify(body) }),
  put: (endpoint, body) => request(endpoint, { method: "PUT", body: JSON.stringify(body) }),
  delete: (endpoint) => request(endpoint, { method: "DELETE" }),
};