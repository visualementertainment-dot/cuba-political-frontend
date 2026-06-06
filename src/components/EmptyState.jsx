import { s } from "../utils/styles";

export const EmptyState = ({ tab, onSetup }) => {
  return (
    <div style={s.emptyWrap}>
      <div style={s.emptyTitle}>{tab === "guardados" ? "Sin artículos guardados" : "Sin noticias"}</div>
      <div style={s.emptyText}>
        {tab === "guardados"
          ? "Guarda artículos con el marcador para leerlos después."
          : "No hay artículos disponibles para las fuentes seleccionadas."}
      </div>
      {tab !== "guardados" && (
        <button style={s.btnBlack} onClick={onSetup}>
          Gestionar fuentes
        </button>
      )}
    </div>
  );
};