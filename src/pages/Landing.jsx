import React from "react";
import { useNavigate } from "react-router-dom";
import i18n from "../i18n";
import logo from "../assets/DREAMMM.png";
import "../styles/landing.css";
export default function Landing() {
  const navigate = useNavigate();

  const selectLanguage = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem("i18nextLng", lng);
    navigate("/home");
  };

  return (
    <div className="landing-page">
      <div className="full">
        <div className="box">
          <img src={logo} alt="Logo" className="logo logoFade" />
          <h1 className="title">dReam</h1>
          <p className="text">اختر اللغة / Choose language</p>
          <div className="langList">
            <button className="langBtn" onClick={() => selectLanguage("en")}>
              English
            </button>
            <button className="langBtn" onClick={() => selectLanguage("fr")}>
              Français
            </button>
            <button className="langBtn" onClick={() => selectLanguage("ar")}>
              العربية
            </button>
            <button className="langBtn" onClick={() => selectLanguage("tn")}>
              Tounsi
            </button>
          </div>
        </div>
      </div>

      <footer className="footer">
        <p>© 2025 Dream Marketplace. All rights reserved.</p>
      </footer>
    </div>
  );
}
