import React from "react";
import "./Header.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch, faBell, faPerson } from "@fortawesome/free-solid-svg-icons";
import { faUser } from "@fortawesome/free-regular-svg-icons";
import DropDown from "../FormInputs/DropDown/DropDown";
import TextInput from "../FormInputs/TextInput/TextInput";
function Header() {
  return (
    <div className="header">
      {/* Logo Div */}
      <div className="logo-text">Logo</div>
      {/* Search Div */}
      <div className="header-input-wrapper">
        <DropDown />
        <TextInput />
      </div>
      {/* Profile Div */}
      <div className="profile-wrapper">
        {" "}
        <FontAwesomeIcon icon={faBell} className="bell-icon" />
        <FontAwesomeIcon icon={faUser} className="profile-icon" />
      </div>
    </div>
  );
}

export default Header;
