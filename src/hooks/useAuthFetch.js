import { useAuth } from "../contexts/AuthContext";

export const useAuthFetch = () => {
  const { token } = useAuth();

  const authFetch = async (url, options = {}) => {
    const headers = {
      "Content-Type": "application/json",
      ...options.headers,
    };
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
    const res = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}${url}`, {
      ...options,
      headers,
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || "Error en la petición");
    }
    return res.json();
  };

  return authFetch;
};