import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { usePreferences } from "../hooks/usePreferences";
import { Phone } from "../components/Phone";
import { s } from "../utils/styles";

export const ProfilePage = () => {
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const { updatePreferences } = usePreferences();
  const [editName, setEditName] = useState(user?.username || "");
  const [notifyUrgent, setNotifyUrgent] = useState(user?.preferences?.notifyUrgent !== false);
  const [notifyComments, setNotifyComments] = useState(user?.preferences?.notifyComments !== false);

  const handleSaveName = async () => {
    if (editName.trim() && editName !== user.username) {
      // Llamada a API directa (podrías mover a hook)
      const token = localStorage.getItem("token");
      const res = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/user/username`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ username: editName.trim() }),
      });
      const data = await res.json();
      if (res.ok) updateUser({ ...user, username: data.username });
      else alert("Error al cambiar nombre");
    }
  };

  const handleSavePrefs = () => {
    updatePreferences({ notifyUrgent, notifyComments });
  };

  return (
    <Phone>
      <div style={s.artWrap}>
        <div style={s.artTopBar}>
          <button style={s.backBtn} onClick={() => navigate(-1)}>← Volver</button>
          <div style={s.artTopRight} />
        </div>
        <div style={s.artScroll}>
          <div style={s.artRuleTop} />
          <div style={s.profileSection}>
            <div style={s.profileAvatar}>{user?.username?.[0]?.toUpperCase() || "U"}</div>
            <div style={s.profileField}>
              <label style={s.profileLabel}>Nombre de usuario</label>
              <input
                style={s.textInput}
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                onBlur={handleSaveName}
              />
            </div>
            <div style={s.profileField}>
              <label style={s.profileLabel}>Correo electrónico</label>
              <div style={s.profileStatic}>{user?.email || "invitado@ejemplo.com"}</div>
            </div>
            <div style={s.profileDivider} />
            <div style={s.profileField}>
              <label style={s.profileLabel}>Preferencias de notificaciones</label>
              <div style={s.checkboxRow}>
                <input type="checkbox" checked={notifyUrgent} onChange={(e) => setNotifyUrgent(e.target.checked)} />
                <span>Recibir alertas de noticias urgentes</span>
              </div>
              <div style={s.checkboxRow}>
                <input type="checkbox" checked={notifyComments} onChange={(e) => setNotifyComments(e.target.checked)} />
                <span>Recibir notificaciones de comentarios</span>
              </div>
              <button style={s.btnBlack} onClick={handleSavePrefs}>Guardar preferencias</button>
            </div>
            {user?.isAdmin && (
              <div style={s.profileField}>
                <button style={s.btnBlack} onClick={() => navigate("/admin")}>🔧 Panel de Administración</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Phone>
  );
};