import React from "react";
import cartloading from "../../assets/images/372.gif";

export default function Loader() {
  return (
    <div className="d-flex justify-content-center align-items-center  vh-100 vw-100">
      <img src={cartloading} alt="Loading cart..." style={{ width: "120px", height: "120px" }} />
    </div>
  );
}
