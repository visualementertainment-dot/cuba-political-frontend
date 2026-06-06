import { apiClient } from "./client";

export const notificationsApi = {
  getAll: () => apiClient.get("/notifications"),
  markRead: (notifId) => apiClient.post(`/notifications/${notifId}/read`),
};