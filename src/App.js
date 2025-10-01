import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Home from "./pages/Home";
import NewProducts from "./pages/NewProducts";
import UsedProducts from "./pages/UsedProducts";
import Services from "./pages/Services";
import Influencers from "./pages/Influencers";
import SubCategoryPages from "./pages/SubCategoryPages"; // ⬅️ subcategories
import "./i18n";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/home" element={<Home />} />

        <Route path="/new-products" element={<NewProducts />} />
        <Route
          path="/new-products/:subcategory"
          element={<SubCategoryPages type="new" />}
        />
        <Route
          path="/new-products/:subcategory/:subSubCategory"
          element={<SubCategoryPages type="new" />}
        />

        <Route path="/used-products" element={<UsedProducts />} />
        <Route
          path="/used-products/:subcategory"
          element={<SubCategoryPages type="used" />}
        />
        <Route
          path="/used-products/:subcategory/:subSubCategory"
          element={<SubCategoryPages type="used" />}
        />

        <Route path="/services" element={<Services />} />

        <Route path="/influencers" element={<Influencers />} />
      </Routes>
    </Router>
  );
}

export default App;
