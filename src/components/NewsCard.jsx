import { s } from "../utils/styles";
import { CAT_COLOR } from "../utils/constants";
import { BookmarkIcon } from "./Icons";

export const NewsCard = ({ article, index, srcMap, isSaved, onSave, onOpen }) => {
  const src = srcMap[article.source];
  const catColor = CAT_COLOR[article.category] || CAT_COLOR.default;
  const isLead = index === 0;

  return (
    <div
      style={{ ...s.card, ...(isLead ? s.cardLead : {}), ...(article.urgent ? s.cardUrgent : {}) }}
      onClick={onOpen}
    >
      {article.urgent && <div style={s.urgentBar} />}
      <div style={s.cardHeader}>
        <span style={{ ...s.cardCat, background: catColor }}>{article.category}</span>
        {article.urgent && <span style={s.urgentChip}>URGENTE</span>}
      </div>
      <div style={isLead ? s.cardTitleLead : s.cardTitle}>{article.title}</div>
      {(isLead || article.source === "periodismodebarrio") && <div style={s.cardSummary}>{article.summary}</div>}
      <div style={s.cardMeta}>
        <div style={s.cardMetaLeft}>
          <span style={s.cardSrc}>{src?.name}</span>
          <span style={s.cardDot}>·</span>
          <span style={s.cardTime}>{article.time}</span>
        </div>
        <button
          style={s.saveIconBtn}
          onClick={(e) => {
            e.stopPropagation();
            onSave(article.id);
          }}
        >
          {isSaved ? "🔖" : <BookmarkIcon />}
        </button>
      </div>
      {index < 7 && <div style={s.cardDivider} />}
    </div>
  );
};