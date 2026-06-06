import { s } from "../utils/styles";

export const TabBar = ({ activeTab, onTabChange, urgentCount }) => {
  const tabs = [
    ["muro", "Mi Muro"],
    ["urgente", "Urgente"],
    ["comunidad", "Comunidad"],
    ["guardados", "Guardados"],
  ];

  return (
    <div style={s.tabRow}>
      {tabs.map(([t, l]) => (
        <button
          key={t}
          style={{ ...s.tabBtn, ...(activeTab === t ? s.tabBtnActive : {}) }}
          onClick={() => onTabChange(t)}
        >
          {t === "urgente" && urgentCount > 0 && <span style={s.urgentPip} />}
          {l}
        </button>
      ))}
    </div>
  );
};