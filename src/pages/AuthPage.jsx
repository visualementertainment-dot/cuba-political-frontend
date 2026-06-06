import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Phone } from "../components/Phone";
import { s } from "../utils/styles";

export const AuthPage = () => {
  const [mode, setMode] = useState("welcome");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login, register, guestLogin } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async () => {
    if (!username || !email || !password) return;
    setLoading(true);
    setError("");
    try {
      await register(username, email, password);
      navigate("/setup");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    if (!email || !password) return;
    setLoading(true);
    setError("");
    try {
      await login(email, password);
      navigate("/feed");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGuest = () => {
    guestLogin();
    navigate("/feed");
  };

  return (
    <Phone>
      <div style={s.authWrap}>
        <div style={s.authTop}>
          <div style={s.authRule} />
          <div style={s.authMasthead}>Cuba Political</div>
          <div style={s.authRule} />
          <div style={s.authRuleThick} />
          <div style={s.authTagline}>
            Noticias cubanas independientes,
            <br />
            en un solo lugar.
          </div>
        </div>
        <div style={s.authCard}>
          {mode === "welcome" && (
            <>
              <div style={s.authCardTitle}>Acceder a Cuba Political</div>
              <button style={s.btnBlack} onClick={() => setMode("login")}>
                Iniciar sesión
              </button>
              <button style={s.btnOutline} onClick={() => setMode("register")}>
                Crear cuenta
              </button>
              <div style={s.authDivLine}>
                <span style={s.authDivText}>o</span>
              </div>
              <button style={s.btnGhost} onClick={handleGuest}>
                Continuar como invitado
              </button>
            </>
          )}
          {mode === "login" && (
            <>
              <div style={s.authCardTitle}>Iniciar sesión</div>
              {error && <div style={{ color: "#8B0000", marginBottom: 8 }}>{error}</div>}
              <input
                style={s.textInput}
                placeholder="Correo electrónico"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                style={s.textInput}
                placeholder="Contraseña"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button style={s.btnBlack} onClick={handleLogin} disabled={loading}>
                {loading ? "Cargando..." : "Entrar"}
              </button>
              <div style={s.authBack} onClick={() => setMode("welcome")}>
                ← Volver
              </div>
            </>
          )}
          {mode === "register" && (
            <>
              <div style={s.authCardTitle}>Crear cuenta</div>
              {error && <div style={{ color: "#8B0000", marginBottom: 8 }}>{error}</div>}
              <input
                style={s.textInput}
                placeholder="Nombre completo"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <input
                style={s.textInput}
                placeholder="Correo electrónico"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                style={s.textInput}
                placeholder="Contraseña"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button style={s.btnBlack} onClick={handleRegister} disabled={loading}>
                {loading ? "Cargando..." : "Registrarme gratis"}
              </button>
              <div style={s.authBack} onClick={() => setMode("welcome")}>
                ← Volver
              </div>
            </>
          )}
        </div>
        <div style={s.authFooter}>Al continuar, aceptas los Términos de uso y la Política de privacidad.</div>
      </div>
    </Phone>
  );
};