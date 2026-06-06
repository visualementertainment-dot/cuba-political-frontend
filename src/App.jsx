import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { SourcesProvider } from "./contexts/SourcesContext";
import { NotificationsProvider } from "./contexts/NotificationsContext";
import { SplashPage } from "./pages/SplashPage";
import { AuthPage } from "./pages/AuthPage";
import { SetupPage } from "./pages/SetupPage";
import { FeedPage } from "./pages/FeedPage";
import { ArticlePage } from "./pages/ArticlePage";
import { NotificationsPage } from "./pages/NotificationsPage";
import { ProfilePage } from "./pages/ProfilePage";
import { AdminPage } from "./pages/AdminPage";

const AdminRoute = ({children}) => { const {user}=useAuth(); return user?.isAdmin ? children : <Navigate to="/feed" replace />; };

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SourcesProvider>
          <NotificationsProvider>
            <Routes>
              <Route path="/" element={<SplashPage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/setup" element={<SetupPage />} />
              <Route path="/feed" element={<FeedPage />} />
              <Route path="/article/:id" element={<ArticlePage />} />
              <Route path="/notifications" element={<NotificationsPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/admin" element={<AdminRoute><AdminPage /></AdminRoute>} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </NotificationsProvider>
        </SourcesProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;