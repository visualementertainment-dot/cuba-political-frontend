import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useSources } from "../contexts/SourcesContext";
import { useNotifications } from "../contexts/NotificationsContext";
import { usePreferences } from "../hooks/usePreferences";
import { useNewsFeed } from "../hooks/useNewsFeed";
import { useSavedArticles } from "../hooks/useSavedArticles";
import { Phone } from "../components/Phone";
import { Header } from "../components/Header";
import { TabBar } from "../components/TabBar";
import { BreakingHeadline } from "../components/BreakingHeadline";
import { NewsCard } from "../components/NewsCard";
import { BottomNav } from "../components/BottomNav";
import { EmptyState } from "../components/EmptyState";
import { ComunidadHeader } from "../components/ComunidadHeader";
import { s } from "../utils/styles";

export const FeedPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { sourcesList } = useSources();
  const { unreadCount } = useNotifications();
  const { selectedSources: userSelectedSources, loading: prefsLoading } = usePreferences();
  const [selectedSources, setSelectedSources] = useState([]);
  const { newsFeed, urgentFeed, comunidadFeed, loading } = useNewsFeed(selectedSources);
  const { savedArticles, toggleSave } = useSavedArticles();
  const [activeTab, setActiveTab] = useState("muro");
  const isGuest = !user?.id || user?.id === 0;

  // Cargar fuentes para invitados desde localStorage
  useEffect(() => {
    if (isGuest) {
      const saved = localStorage.getItem("guestSelectedSources");
      if (saved) {
        setSelectedSources(JSON.parse(saved));
      } else if (sourcesList.length > 0) {
        // Por defecto, todas las fuentes
        setSelectedSources(sourcesList.map(s => s.id));
      }
    } else {
      setSelectedSources(userSelectedSources);
    }
  }, [isGuest, userSelectedSources, sourcesList]);

  let currentFeed = [];
  if (activeTab === "muro") currentFeed = newsFeed;
  else if (activeTab === "urgente") currentFeed = urgentFeed;
  else if (activeTab === "comunidad") currentFeed = comunidadFeed;
  else if (activeTab === "guardados") {
    currentFeed = newsFeed.filter((a) => savedArticles.includes(a.id));
  }

  const srcMap = Object.fromEntries(sourcesList.map((s) => [s.id, s]));

  return (
    <Phone>
      <Header
        unreadCount={unreadCount}
        onNotifications={() => navigate("/notifications")}
        onProfile={() => navigate("/profile")}
        username={user?.username}
      />
      <TabBar activeTab={activeTab} onTabChange={setActiveTab} urgentCount={urgentFeed.length} />
      {activeTab === "muro" && urgentFeed.length > 0 && <BreakingHeadline article={urgentFeed[0]} />}
      <div style={s.scroll}>
        {activeTab === "comunidad" && <ComunidadHeader />}
        {loading || prefsLoading ? (
          <div style={s.emptyWrap}>Cargando...</div>
        ) : currentFeed.length === 0 ? (
          <EmptyState tab={activeTab} onSetup={() => navigate("/setup")} />
        ) : (
          currentFeed.map((n, i) => (
            <NewsCard
              key={n.id}
              article={n}
              index={i}
              srcMap={srcMap}
              isSaved={savedArticles.includes(n.id)}
              onSave={toggleSave}
              onOpen={() => navigate(`/article/${n.id}`, { state: { article: n } })}
            />
          ))
        )}
        <div style={{ height: 16 }} />
      </div>
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} onSources={() => navigate("/setup")} />
    </Phone>
  );
};