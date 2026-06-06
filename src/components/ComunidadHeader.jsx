import { s } from "../utils/styles";

export const ComunidadHeader = () => {
  return (
    <div style={s.comunidadBanner}>
      <div style={s.comunidadIcon}>💬</div>
      <div>
        <div style={s.comunidadTitle}>Periodismo de Barrio</div>
        <div style={s.comunidadSub}>
          Reportes directos de periodistas independientes y activistas sobre el terreno en Cuba.
        </div>
      </div>
    </div>
  );
};