import { apiClient } from "./client";

export const commentsApi = {
  // Obtener comentarios de un artículo
  getByArticle: async (articleId) => {
    const comments = await apiClient.get(`/comments/${articleId}`);
    return (comments || []).map(comment => ({
      ...comment,
      id: comment._id,
      timestamp: comment.createdAt
    }));
  },
  
  // Crear nuevo comentario
  create: async (articleId, text) => {
    const comment = await apiClient.post(`/comments/${articleId}`, { text });
    return {
      ...comment,
      id: comment._id,
      timestamp: comment.createdAt
    };
  },
  
  // Editar comentario existente
  update: async (commentId, text) => {
    const comment = await apiClient.put(`/comments/${commentId}`, { text });
    return {
      ...comment,
      id: comment._id,
      timestamp: comment.createdAt
    };
  },
  
  // Eliminar comentario
  delete: (commentId) => apiClient.delete(`/comments/${commentId}`),
};