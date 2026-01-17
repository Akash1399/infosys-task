import React from "react";
import "./SideNav.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRightArrowLeft } from "@fortawesome/free-solid-svg-icons/faArrowRightArrowLeft";
import {
  faAdd,
  faArrowLeft,
  faArrowRight,
  faComputer,
  faGear,
  faSearch,
} from "@fortawesome/free-solid-svg-icons";
function SideNav() {
  return (
    <div className="side-nav">
      <FontAwesomeIcon icon={faArrowRight} className="side-nav-icon" color="white" />
      <FontAwesomeIcon icon={faComputer} className="side-nav-icon" color="white" />
      <FontAwesomeIcon icon={faAdd} className="side-nav-icon" color="white" />
      <FontAwesomeIcon icon={faGear} className="side-nav-icon" color="white" />
      <FontAwesomeIcon icon={faSearch} className="side-nav-icon" color="white" />
    </div>
  );
}

export default SideNav;
