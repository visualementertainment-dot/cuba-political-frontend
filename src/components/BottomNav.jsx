import { s } from "../utils/styles";
import { HomeIcon, AlertIcon, ChatIcon, BookmarkIcon, GridIcon } from "./Icons";

export const BottomNav = ({ activeTab, onTabChange, onSources }) => {
  const items = [
    { id: "muro", label: "Inicio", icon: <HomeIcon /> },
    { id: "urgente", label: "Urgente", icon: <AlertIcon /> },
    { id: "comunidad", label: "Comunidad", icon: <ChatIcon /> },
    { id: "guardados", label: "Guardados", icon: <BookmarkIcon /> },
    { id: "sources", label: "Fuentes", icon: <GridIcon /> },
  ];

  return (
    <div style={s.bottomNav}>
      {items.map((item) => (
        <button
          key={item.id}
          style={{ ...s.navBtn, ...(activeTab === item.id ? s.navBtnActive : {}) }}
          onClick={() => (item.id === "sources" ? onSources() : onTabChange(item.id))}
        >
          <span style={{ ...s.navIcon, ...(activeTab === item.id ? { color: "#1a1a1a" } : {}) }}>
            {item.icon}
          </span>
          <span
            style={{
              ...s.navLabel2,
              ...(activeTab === item.id ? { color: "#1a1a1a", fontWeight: 700 } : {}),
            }}
          >
            {item.label}
          </span>
        </button>
      ))}
    </div>
  );
};