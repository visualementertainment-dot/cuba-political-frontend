import { apiClient } from "./client";

export const authApi = {
  register: (username, email, password) =>
    apiClient.post("/auth/register", { username, email, password }),
  login: (email, password) =>
    apiClient.post("/auth/login", { email, password }),
};