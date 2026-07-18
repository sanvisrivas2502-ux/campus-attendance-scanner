import "./profile.css";

import { useNavigate } from "react-router-dom";

import {
  FiUser,
  FiMail,
  FiBook,
  FiLogOut,
  FiArrowLeft,
  FiHash,
  FiCalendar
} from "react-icons/fi";

function Profile() {

  const navigate = useNavigate();

  return (

    <div className="profile">

      {/* Header */}

      <div className="profile-header">

        <button
          className="back-btn"
          onClick={() => navigate("/dashboard")}
        >
          <FiArrowLeft />
        </button>

        <h2>Profile</h2>

      </div>

      {/* Profile Card */}

      <div className="profile-card">

        <div className="profile-avatar">

          <FiUser />

        </div>

        <h2>Student Name</h2>

        <p>student@college.edu</p>

      </div>

      {/* Information */}

      <div className="info-card">

        <div className="info-row">

          <FiHash />

          <span>Student ID</span>

          <strong>********</strong>

        </div>

        <div className="info-row">

          <FiBook />

          <span>Department</span>

          <strong>--</strong>

        </div>

        <div className="info-row">

          <FiCalendar />

          <span>Academic Year</span>

          <strong>--</strong>

        </div>

        <div className="info-row">

          <FiMail />

          <span>Email</span>

          <strong>student@college.edu</strong>

        </div>

      </div>

      {/* Logout */}

      <button
        className="logout-btn"
        onClick={() => navigate("/login")}
      >

        <FiLogOut />

        Logout

      </button>

    </div>

  );

}

export default Profile;