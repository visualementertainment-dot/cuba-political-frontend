import { useState, useEffect } from "react";
import { userApi } from "../api/user";
import { useAuth } from "../contexts/AuthContext";

export const usePreferences = () => {
  const { user, updateUser, token } = useAuth();
  const [selectedSources, setSelectedSources] = useState([]);
  const [loading, setLoading] = useState(true);
  const isGuest = !token;

  const loadPreferences = async () => {
    if (isGuest) {
      // Cargar preferencias desde localStorage para invitados
      const saved = localStorage.getItem("guestSelectedSources");
      if (saved) {
        setSelectedSources(JSON.parse(saved));
      } else {
        // Seleccionar todas las fuentes por defecto para invitados
        const { sourcesApi } = await import("../api/sources");
        const allSources = await sourcesApi.getAll();
        setSelectedSources(allSources.map(s => s.id));
      }
      setLoading(false);
      return;
    }

    try {
      const prefs = await userApi.getPreferences();
      if (prefs.selectedSources) {
        setSelectedSources(prefs.selectedSources);
      }
    } catch (err) {
      console.error("Error cargando preferencias:", err);
    } finally {
      setLoading(false);
    }
  };

  const updatePreferences = async (prefs) => {
    if (isGuest) {
      // Guardar en localStorage para invitados
      if (prefs.selectedSources) {
        localStorage.setItem("guestSelectedSources", JSON.stringify(prefs.selectedSources));
        setSelectedSources(prefs.selectedSources);
      }
      return;
    }

    try {
      const newPrefs = await userApi.updatePreferences(prefs);
      if (prefs.selectedSources) setSelectedSources(prefs.selectedSources);
      if (updateUser) updateUser({ ...user, preferences: { ...user?.preferences, ...newPrefs } });
    } catch (err) {
      alert("Error al guardar preferencias: " + err.message);
    }
  };

  useEffect(() => {
    loadPreferences();
  }, [token]);

  return { selectedSources, setSelectedSources, updatePreferences, loading };
};