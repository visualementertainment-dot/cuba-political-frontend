import { useState, useEffect } from "react";
import { commentsApi } from "../api/comments";
import { useAuth } from "../contexts/AuthContext";
import { useNotifications } from "../contexts/NotificationsContext";

export const useComments = (articleId) => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const { loadNotifications } = useNotifications();

  const loadComments = async () => {
    if (!articleId) return;
    setLoading(true);
    try {
      const data = await commentsApi.getByArticle(articleId);
      setComments(data);
    } catch (err) {
      console.error("Error cargando comentarios:", err);
    } finally {
      setLoading(false);
    }
  };

  const addComment = async (text) => {
    if (!user || user.id === 0) {
      alert("Debes iniciar sesión para comentar.");
      return;
    }
    try {
      const newComment = await commentsApi.create(articleId, text);
      setComments((prev) => [newComment, ...prev]);
      loadNotifications();
    } catch (err) {
      alert("Error al publicar comentario: " + err.message);
    }
  };

  const editComment = async (commentId, newText) => {
    try {
      const updated = await commentsApi.update(commentId, newText);
      setComments((prev) => prev.map((c) => (c.id === commentId ? updated : c)));
    } catch (err) {
      alert("Error al editar: " + err.message);
    }
  };

  const deleteComment = async (commentId) => {
    try {
      await commentsApi.delete(commentId);
      setComments((prev) => prev.filter((c) => c.id !== commentId));
    } catch (err) {
      alert("Error al eliminar: " + err.message);
    }
  };

  useEffect(() => {
    if (articleId) loadComments();
  }, [articleId]);

  return { comments, loading, addComment, editComment, deleteComment, reloadComments: loadComments };
};