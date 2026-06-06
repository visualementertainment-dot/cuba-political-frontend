import { useNavigate } from "react-router-dom";
import { useSources } from "../contexts/SourcesContext";
import { usePreferences } from "../hooks/usePreferences";
import { useAuth } from "../contexts/AuthContext";
import { Phone } from "../components/Phone";
import { s } from "../utils/styles";

export const SetupPage = () => {
  const { sourcesList } = useSources();
  const { selectedSources, setSelectedSources, updatePreferences } = usePreferences();
  const { user } = useAuth();
  const navigate = useNavigate();
  const isGuest = !user?.id || user?.id === 0;

  const toggle = (id) => {
    setSelectedSources((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleDone = async () => {
    if (isGuest) {
      // Guardar fuentes seleccionadas en localStorage para invitados
      localStorage.setItem("guestSelectedSources", JSON.stringify(selectedSources));
      navigate("/feed");
    } else {
      await updatePreferences({ selectedSources });
      navigate("/feed");
    }
  };

  return (
    <Phone>
      <div style={s.setupWrap}>
        <div style={s.setupHeaderBox}>
          <div style={s.headerRuleThick} />
          <div style={s.setupTitle}>
            Personaliza
            <br />
            tu muro
          </div>
          <div style={s.setupSub}>Selecciona las fuentes que deseas seguir. Puedes modificarlas en cualquier momento.</div>
          <div style={s.setupRuleThin} />
        </div>
        <div style={s.setupList}>
          {sourcesList.map((src) => {
            const on = selectedSources.includes(src.id);
            return (
              <div key={src.id} style={{ ...s.srcRow, ...(on ? s.srcRowOn : {}) }} onClick={() => toggle(src.id)}>
                <div style={s.srcInitials}>{src.icon}</div>
                <div style={s.srcMeta}>
                  <div style={s.srcName}>{src.name}</div>
                  <div style={s.srcCat}>{src.category}</div>
                </div>
                <div style={{ ...s.srcCheck, ...(on ? s.srcCheckOn : {}) }}>
                  {on && <span style={{ color: "#fff", fontSize: 11, lineHeight: 1 }}>✓</span>}
                </div>
              </div>
            );
          })}
        </div>
        <div style={s.setupBottom}>
          <div style={s.setupCount}>{selectedSources.length} fuentes seleccionadas</div>
          <button
            style={{ ...s.btnBlack, opacity: selectedSources.length === 0 ? 0.3 : 1 }}
            disabled={selectedSources.length === 0}
            onClick={handleDone}
          >
            Ver mi muro →
          </button>
        </div>
      </div>
    </Phone>
  );
};