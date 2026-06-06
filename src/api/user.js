import { apiClient } from "./client";

export const userApi = {
  getPreferences: () => apiClient.get("/user/preferences"),
  updatePreferences: (prefs) => apiClient.put("/user/preferences", prefs),
  updateUsername: (username) => apiClient.put("/user/username", { username }),
};