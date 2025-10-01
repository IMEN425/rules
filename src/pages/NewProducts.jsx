import React from "react";
import { Link } from "react-router-dom";

const newProductSubcategories = [
  "energy",
  "electronics",
  "clothes",
  "sports",
  "toys",
  "books",
  "beauty",
  "furniture",
  "food",
];

export default function NewProducts() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>🆕 New Products</h2>
      <ul>
        {newProductSubcategories.map((sub) => (
          <li key={sub}>
            <Link to={`/new-products/${sub}`}>{sub}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
