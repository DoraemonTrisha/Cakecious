
import React from "react";
import "./SweetAlert.css";

function SweetAlertComponent({
  confirm,
  cancel,
  title,
  subtitle,
}) {
  return (
    <div className="custom-alert-overlay">
      <div className="custom-alert-box">
        <div className="custom-alert-icon">!</div>

        <h2>{title}</h2>
        <p>{subtitle}</p>

        <div className="custom-alert-buttons">
          <button
            type="button"
            className="custom-alert-confirm"
            onClick={confirm}
          >
            Yes, delete it!
          </button>

          <button
            type="button"
            className="custom-alert-cancel"
            onClick={cancel}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default SweetAlertComponent;
