import { useState, useEffect } from "react";
import { newsApi } from "../api/news";
import { useAuth } from "../contexts/AuthContext";

export const useSavedArticles = () => {
  const [savedArticles, setSavedArticles] = useState([]); // Array de IDs
  const { token } = useAuth();

  const loadSaved = async () => {
    if (!token) return;
    try {
      const saved = await newsApi.getSaved();
      setSavedArticles(saved.map(a => a.id));
    } catch (err) {
      console.error("Error cargando guardados:", err);
    }
  };

  const toggleSave = async (articleId) => {
    const isSaved = savedArticles.includes(articleId);
    try {
      if (isSaved) {
        await newsApi.unsave(articleId);
        setSavedArticles((prev) => prev.filter((id) => id !== articleId));
      } else {
        await newsApi.save(articleId);
        setSavedArticles((prev) => [...prev, articleId]);
      }
    } catch (err) {
      alert("Error al guardar: " + err.message);
    }
  };

  useEffect(() => {
    loadSaved();
  }, [token]);

  return { savedArticles, toggleSave, loadSaved };
};