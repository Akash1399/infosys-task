import React from "react";
import "./BreadCrum.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
function BreadCrum() {
  return (
    <div className="bread-crum-wrapper">
      <span className="parent-path">Home</span>
      <FontAwesomeIcon
        icon={faArrowRight}
        color="#88898c"
        className="side-nav-icon"
      />
      <span className="parent-path">Admin</span>
      <FontAwesomeIcon
        icon={faArrowRight}
        color="#88898c"
        className="side-nav-icon"
      />{" "}
      <span className="child-path">Access Control</span>
    </div>
  );
}

export default BreadCrum;
