import React from "react";
import "./Content.css";
import SideNav from "../SideNav/SideNav";
import BreadCrum from "../BreadCrum/BreadCrum";
import TextInput from "../FormInputs/TextInput/TextInput";
import DropDown from "../FormInputs/DropDown/DropDown";
function Content() {
  return (
    <div className="content-wrapper">
      <SideNav />
      {/* FOrm Content */}
      <div className="form-content-wrapper">
        <BreadCrum />
        {/* Form Container */}
        <div className="form-container">
          {/* FOrm HEading div */}
          <div className="form-header-container">
            <span className="form-heading">
              Maintain Role Level Access Control
            </span>
          </div>
          {/* Form Content Div */}
          <div className="form-content-div-wrapper">
            <div className="form-content-div">
              <div>
                <span className="form-heading-title">Search Criteria</span>
              </div>
              {/* Form input wrapper */}
              <div className="form-input-wrapper">
                <div className="input-grid-item">
                  <TextInput width="100%" label="Role" />
                </div>
                <div className="input-grid-item">
                  <DropDown width="100%" label="Category" />
                </div>
                <div className="input-grid-item">
                  <TextInput width="100%" label="Search" />
                </div>
                <div className="input-grid-item">
                  <DropDown width="100%" label="Status" />
                </div>
              </div>
              {/* Submit Buttons div */}
              <div className="submit-button-div">
                <span className="clar-button">Clear</span>
                <div className="submit-button">Search</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Content;
