import { s } from "../utils/styles";

export const Phone = ({ children }) => {
  return (
    <div style={s.phoneBg}>
      <div style={s.phone}>
        <div style={s.phoneBevel}>
          <div style={s.notch} />
          {children}
        </div>
      </div>
    </div>
  );
};