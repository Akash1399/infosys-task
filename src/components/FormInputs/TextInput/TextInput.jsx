import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import "./TextInput.css";
function TextInput({ label = false, width = "250px" }) {
  return (
    <div className="text-wrapper" style={{ width }}>
      {label && <span className="input-label">{label}</span>}
      <div className="search-wrapper">
        <input type="text" placeholder="Search" className="search-input" />
        <FontAwesomeIcon icon={faSearch} className="search-icon" />
      </div>
    </div>
  );
}

export default TextInput;
