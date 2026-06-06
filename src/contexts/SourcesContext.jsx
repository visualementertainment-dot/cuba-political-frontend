import { createContext, useContext, useState, useEffect } from "react";
import { sourcesApi } from "../api/sources";

const SourcesContext = createContext();

export const SourcesProvider = ({ children }) => {
  const [sourcesList, setSourcesList] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadSources = async () => {
    try {
      const data = await sourcesApi.getAll();
      setSourcesList(data);
    } catch (err) {
      console.error("Error cargando fuentes:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSources();
  }, []);

  return (
    <SourcesContext.Provider value={{ sourcesList, loading, reloadSources: loadSources }}>
      {children}
    </SourcesContext.Provider>
  );
};

export const useSources = () => useContext(SourcesContext);