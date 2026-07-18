import "./login.css";

import { FiMail } from "react-icons/fi";
import { FiLock } from "react-icons/fi";
import { FiEye } from "react-icons/fi";
import { MdOutlineCameraAlt } from "react-icons/md";

import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  return (

    <div className="login-container">

      <div className="login-card">

        <div className="logo">

          <MdOutlineCameraAlt className="logo-icon" />

        </div>

        <h1>Welcome Back</h1>

        <p className="subtitle">
          Sign in to continue
        </p>

        <div className="input-box">

          <FiMail className="input-icon" />

          <input
            type="email"
            placeholder="College Email"
          />

        </div>

        <div className="input-box">

          <FiLock className="input-icon" />

          <input
            type="password"
            placeholder="Password"
          />

          <FiEye className="eye" />

        </div>

        <p className="forgot">
          Forgot Password?
        </p>

        <button onClick={() => navigate("/dashboard")}>
          Login
        </button>

      </div>

    </div>

  );

}

export default Login;