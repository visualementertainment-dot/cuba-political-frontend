import { apiClient } from "./client";

export const adminApi = {
  // ============ COMENTARIOS ============
  getAllComments: async () => {
    const response = await apiClient.get("/admin/comments");
    // El backend devuelve { comments: [], total, page, totalPages }
    const comments = (response.comments || []).map(c => ({
      ...c,
      id: c._id,
      timestamp: c.createdAt,
      articleTitle: c.articleTitle || "Artículo eliminado"
    }));
    return comments;
  },
  
  updateComment: (commentId, text) => apiClient.put(`/admin/comments/${commentId}`, { text }),
  
  deleteComment: (commentId) => apiClient.delete(`/admin/comments/${commentId}`),
  
  // ============ NOTICIAS ============
  createNews: (data) => apiClient.post("/admin/news", data),
  
  updateNews: async (newsId, data) => {
    const article = await apiClient.put(`/admin/news/${newsId}`, data);
    return { ...article, id: article._id };
  },
  
  deleteNews: (newsId) => apiClient.delete(`/admin/news/${newsId}`),
  
  // ============ FUENTES ============
  getAllSources: () => apiClient.get("/admin/sources"),
  
  createSource: (data) => apiClient.post("/admin/sources", data),
  
  updateSource: (sourceId, data) => apiClient.put(`/admin/sources/${sourceId}`, data),
  
  deleteSource: (sourceId) => apiClient.delete(`/admin/sources/${sourceId}`),
  
  // ============ USUARIOS ============
  getAllUsers: async () => {
    const users = await apiClient.get("/admin/users");
    return users.map(u => ({ ...u, id: u._id }));
  },
  
  toggleAdmin: (userId, isAdmin) => apiClient.put(`/admin/users/${userId}/role`, { isAdmin }),
  
  deleteUser: (userId) => apiClient.delete(`/admin/users/${userId}`),
};