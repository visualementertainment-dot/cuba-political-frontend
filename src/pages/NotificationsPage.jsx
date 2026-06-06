import { useNavigate } from "react-router-dom";
import { useNotifications } from "../contexts/NotificationsContext";
import { Phone } from "../components/Phone";
import { s } from "../utils/styles";

export const NotificationsPage = () => {
  const navigate = useNavigate();
  const { notifications, markRead } = useNotifications();

  return (
    <Phone>
      <div style={s.notifWrap}>
        <div style={s.notifHeader}>
          <button style={s.backBtn} onClick={() => navigate(-1)}>← Volver</button>
          <div style={s.notifTitle}>Notificaciones</div>
        </div>
        <div style={s.headerRuleThick} />
        <div style={s.notifList}>
          {notifications.length === 0 && (
            <div style={s.emptyWrap}>No hay notificaciones.</div>
          )}
          {notifications.map((n) => (
            <div
              key={n._id}
              style={{ ...s.notifItem, ...(n.unread ? s.notifUnread : {}) }}
              onClick={() => n.unread && markRead(n._id)}
            >
              {n.unread && <div style={s.notifPip} />}
              <div style={s.notifIcon}>{n.icon}</div>
              <div style={s.notifBody}>
                <div style={s.notifText}>{n.text}</div>
                <div style={s.notifTime}>{new Date(n.time).toLocaleString()}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Phone>
  );
};