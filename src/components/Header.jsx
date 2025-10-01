import React from "react";
import logo from "../assets/DREAMMM.png";

export default function Header({ title, subtitle }) {
  return (
    <header>
      <div className="text-container">
        {title && <h1 className="title">{title}</h1>}
        {subtitle && <p className="subtitle">{subtitle}</p>}
      </div>
      <div className="logo">
        <img src={logo} alt="Logo" />
      </div>
    </header>
  );
}
