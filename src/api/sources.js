import { apiClient } from "./client";

export const sourcesApi = {
  getAll: () => apiClient.get("/sources"),
};