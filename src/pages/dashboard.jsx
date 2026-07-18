import "./dashboard.css";

import Stat from "../components/stat";
import {
  FiCamera,
  FiSun,
  FiBarChart2
} from "react-icons/fi";

import { FaRegCircleUser } from "react-icons/fa6";

import { useNavigate } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();

  // Placeholder name (Replace with logged-in student's name later)
  const studentName = "Student";

  // Greeting based on current time
  const hour = new Date().getHours();

  let greeting = "Good Morning";

  if (hour >= 12 && hour < 17) {
    greeting = "Good Afternoon";
  }

  if (hour >= 17) {
    greeting = "Good Evening";
  }

  // Dynamic Date
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (

    <div className="dashboard">

      {/* Header */}

      {/* Header */}

<div className="dashboard-header">

  <div className="header-left">

    <p className="greeting">

      <FiSun className="sun-icon" />

      {greeting}

    </p>

    <h1>{studentName}</h1>

    <span>{today}</span>

  </div>

  <div
    className="profile-icon"
    onClick={() => navigate("/profile")}
  >

    <FaRegCircleUser />

  </div>

</div>

      {/* Scan Card */}

      <div className="scan-card">

        <div className="scan-icon">

          <FiCamera />

        </div>

        <h2>Scan Attendance</h2>

        <p>

          Scan your QR code to securely mark your attendance.

        </p>

        <button
          className="scan-btn"
          onClick={() => navigate("/scanner")}
        >

          Scan Now

        </button>

      </div>

      {/* Attendance Overview */}

      <div className="overview">

        <div className="overview-heading">

      <h2>Attendance Overview</h2>

      <p>
        Attendance information will appear here
        after successful QR scans.
      </p>
    </div>

        <div className="stats-grid">

          <Stat
            title="Present"
            value="--"
          />

          <Stat
            title="Absent"
            value="--"
          />

          <Stat
            title="Classes"
            value="--"
          />

          <Stat
            title="Attendance"
            value="--%"
          />

        </div>

      </div>

      {/* Quick Actions */}

<div className="quick-actions">

  <h2>Quick Actions</h2>

  <div className="action-grid">

    <div
      className="action-card"
      onClick={() => navigate("/statistics")}
    >

      <div className="action-icon">
        <FiBarChart2 />
      </div>

      <h3>Statistics</h3>

      <p>
        View attendance analytics
      </p>

    </div>



    <div
      className="action-card"
      onClick={() => navigate("/profile")}
    >

      <div className="action-icon">
        <FaRegCircleUser />
    </div>

      <h3>Profile</h3>

      <p>
        View your profile
      </p>

    </div>

  </div>

</div>

      {/* Recent Activity */}

      <div className="activity">

        <h2>Recent Activity</h2>

        <div className="activity-card">

          <strong>No Recent Activity</strong>
          
          <p>
            Your attendance activity will be displayed
            here after your first successful QR attendance.
          </p>

        </div>

      </div>

    </div>

  );

}

export default Dashboard;