import { useState, useEffect } from "react";
import { newsApi } from "../api/news";

export const useNewsFeed = (sources) => {
  const [newsFeed, setNewsFeed] = useState([]);
  const [urgentFeed, setUrgentFeed] = useState([]);
  const [comunidadFeed, setComunidadFeed] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadNews = async (srcList) => {
    if (!srcList || srcList.length === 0) {
      setNewsFeed([]);
      setUrgentFeed([]);
      setComunidadFeed([]);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const { articles } = await newsApi.fetchBySources(srcList);
      setNewsFeed(articles);
      setUrgentFeed(articles.filter((a) => a.urgent === true));
      setComunidadFeed(articles.filter((a) => a.source === "periodismodebarrio"));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (sources) loadNews(sources);
  }, [sources]);

  return { newsFeed, urgentFeed, comunidadFeed, loading, error, reload: loadNews };
};