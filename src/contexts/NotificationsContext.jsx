import { createContext, useContext, useState, useEffect } from "react";
import { notificationsApi } from "../api/notifications";
import { useAuth } from "./AuthContext";

const NotificationsContext = createContext();

export const NotificationsProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const { token } = useAuth();

  const loadNotifications = async () => {
    if (!token) return;
    try {
      const data = await notificationsApi.getAll();
      setNotifications(data);
    } catch (err) {
      console.error("Error cargando notificaciones:", err);
    }
  };

  const markRead = async (notifId) => {
    try {
      await notificationsApi.markRead(notifId);
      setNotifications((prev) =>
        prev.map((n) => (n._id === notifId ? { ...n, unread: false } : n))
      );
    } catch (err) {
      console.error("Error al marcar leída:", err);
    }
  };

  useEffect(() => {
    if (token) loadNotifications();
  }, [token]);

  return (
    <NotificationsContext.Provider value={{ notifications, loadNotifications, markRead, unreadCount: notifications.filter(n => n.unread).length }}>
      {children}
    </NotificationsContext.Provider>
  );
};

export const useNotifications = () => useContext(NotificationsContext);