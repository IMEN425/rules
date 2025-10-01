import React from "react";
import { Link } from "react-router-dom";
import "../styles/UsedProducts.css";

const usedProductSubcategories = [
  "cars",
  "phones",
  "laptops",
  "furniture",
  "clothing",
  "books",
  "bicycles",
  "tools",
  "musical-instruments",
  "electronics",
  "beauty",
];

const subSubCategories = {
  clothing: ["men", "women", "kids"],
  electronics: ["phones", "laptops", "tv"],
  furniture: ["sofa", "table", "chair"],
  books: ["novels", "comics", "textbooks"],
  beauty: ["makeup", "skincare", "haircare"],
};

export default function UsedProducts() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>♻️ Used Products</h2>
      <p>Browse high-quality second-hand items.</p>

      {usedProductSubcategories.map((sub) => (
        <div key={sub} style={{ marginBottom: "20px" }}>
          <h3>{sub}</h3>

          {subSubCategories[sub] && (
            <div className="subSubCarousel">
              {subSubCategories[sub].map((subSub) => (
                <Link
                  key={subSub}
                  to={`/used-products/${sub}/${subSub}`}
                  className="subSubItem"
                >
                  {subSub}
                </Link>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
