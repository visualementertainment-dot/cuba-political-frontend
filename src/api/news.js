import { apiClient } from "./client";

export const newsApi = {
  fetchBySources: async (sources, page = 1, urgent = false, category = null) => {
    let url = `/news?sources=${sources.join(",")}&page=${page}&limit=30`;
    if (urgent) url += "&urgent=true";
    if (category) url += `&category=${category}`;
    
    const response = await apiClient.get(url);
    const articles = (response.articles || []).map(article => ({
      ...article,
      id: article._id,
      time: article.publishedAt ? new Date(article.publishedAt).toLocaleString() : "Fecha desconocida"
    }));
    return { articles, total: response.total, page: response.page, totalPages: response.totalPages };
  },
  
  save: (articleId) => apiClient.post(`/user/news/${articleId}/save`),
  unsave: (articleId) => apiClient.delete(`/user/news/${articleId}/save`),
  
  getSaved: async () => {
    const savedArticles = await apiClient.get("/user/saved");
    return (savedArticles || []).map(article => ({
      ...article,
      id: article._id,
      time: article.publishedAt ? new Date(article.publishedAt).toLocaleString() : "Fecha desconocida"
    }));
  },
  
  getById: async (articleId) => {
    const article = await apiClient.get(`/news/${articleId}`);
    return {
      ...article,
      id: article._id,
      time: article.publishedAt ? new Date(article.publishedAt).toLocaleString() : "Fecha desconocida"
    };
  },
  
  incrementReads: (articleId) => apiClient.post(`/news/${articleId}/read`)
};