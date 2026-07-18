import "./splash.css";
import { FiCamera } from "react-icons/fi";

import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Splash() {

  const navigate = useNavigate();

  useEffect(() => {

    const timer = setTimeout(() => {

      navigate("/login");

    },2500);

    return () => clearTimeout(timer);

  },[]);

  return (

    <div className="splash-container">

      <FiCamera className="logo-icon"/>

      <h1 className="logo-text">
        AttendX
      </h1>

      <p className="tagline">
        Smart Campus Attendance
      </p>

    </div>

  );

}

export default Splash;