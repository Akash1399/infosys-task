import React from "react";
import "./DropDown.css";
function DropDown({ label = false, width = "250px" }) {
  return (
    <div className="dropdown-wrapper" style={{ width }}>
      {label && <span className="input-label">{label}</span>}

      <select className="category-input" defaultValue={"categories"}>
        <option value="all">All</option>
        <option value="products">Products</option>
        <option value="categories">Categories</option>
      </select>
    </div>
  );
}

export default DropDown;
