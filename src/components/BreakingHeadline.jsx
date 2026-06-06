import { s } from "../utils/styles";

export const BreakingHeadline = ({ article }) => {
  if (!article) return null;
  return (
    <div style={s.breaking}>
      <span style={s.breakingTag}>ÚLTIMA HORA</span>
      <span style={s.breakingHeadline}>{article.title}</span>
    </div>
  );
};