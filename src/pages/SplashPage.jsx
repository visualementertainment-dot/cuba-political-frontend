import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Phone } from "../components/Phone";
import { s } from "../utils/styles";

export const SplashPage = () => {
  const [done, setDone] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setDone(true);
      setTimeout(() => navigate("/auth"), 400);
    }, 1800);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <Phone>
      <div style={{ ...s.splashWrap, opacity: done ? 0 : 1, transition: "opacity 0.4s" }}>
        <div style={s.splashRule} />
        <div style={s.splashLogo}>Cuba Political</div>
        <div style={s.splashRule} />
        <div style={s.splashSub}>El periodismo cubano, reunido.</div>
      </div>
    </Phone>
  );
};