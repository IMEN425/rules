import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Header from "../components/Header";
import "../styles/Home.css";

export default function Home() {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    alert(`You searched for: ${search}`);
  };

  return (
    <div className="home-page">
      <Header title="dReam" subtitle="A million choices in One Marketplace" />

      <nav>
        <button onClick={() => navigate("/new-products")}>New Products</button>
        <button onClick={() => navigate("/used-products")}>
          Used Products
        </button>
        <button onClick={() => navigate("/services")}>Services</button>
        <button onClick={() => navigate("/influencers")}>Influencers</button>
      </nav>

      <div className="search-box">
        <form onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
      </div>
    </div>
  );
}
