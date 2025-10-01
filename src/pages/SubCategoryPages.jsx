import React from "react";
import { useParams } from "react-router-dom";

export default function SubCategoryPage({ type }) {
  const { subcategory, subSubCategory } = useParams();

  return (
    <div style={{ padding: "20px" }}>
      <h2>{type === "used" ? "Used Products" : "New Products"}</h2>
      <h3>Subcategory: {subcategory}</h3>
      {subSubCategory && <h4>Sub-Subcategory: {subSubCategory}</h4>}
    </div>
  );
}
