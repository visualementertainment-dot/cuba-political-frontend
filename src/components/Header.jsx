import { s } from "../utils/styles";
import { fmtDate } from "../utils/dateUtils";
import { BellIcon } from "./Icons";

export const Header = ({ unreadCount, onNotifications, onProfile, username }) => {
  return (
    <div style={s.header}>
      <div style={s.statusBar}>
        <span style={s.statusTime}>9:41</span>
        <span style={s.statusIcons}>▲▲ 100%</span>
      </div>
      <div style={s.headerRule} />
      <div style={s.headerMain}>
        <div style={s.headerDate}>{fmtDate()}</div>
        <div style={s.masthead}>Cuba Political</div>
        <div style={s.headerActions}>
          <button style={s.iconBtn} onClick={onNotifications}>
            <BellIcon />
            {unreadCount > 0 && <span style={s.badge}>{unreadCount}</span>}
          </button>
          <button style={s.avatarCircle} onClick={onProfile}>
            {username?.[0]?.toUpperCase() || "A"}
          </button>
        </div>
      </div>
      <div style={s.headerRule} />
      <div style={s.headerRuleThick} />
    </div>
  );
};