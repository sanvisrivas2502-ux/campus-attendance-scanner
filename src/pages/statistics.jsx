import { useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiBarChart2,
  FiCheckCircle,
  FiXCircle,
  FiBookOpen
} from "react-icons/fi";

import "./statistics.css";

function Statistics() {

  const navigate = useNavigate();

  return (

    <div className="statistics">

      {/* Header */}

      <div className="statistics-header">

        <button
          className="back-btn"
          onClick={() => navigate("/dashboard")}
        >
          <FiArrowLeft />
        </button>

        <h2>Statistics</h2>

      </div>


      {/* Overall Attendance */}

      <div className="attendance-card">

        <div className="circle">

          <FiBarChart2 size={45} />

        </div>

        <h2 style={{ marginTop: "20px" }}>
          Attendance Overview
        </h2>

        <p
          style={{
            textAlign: "center",
            marginTop: "10px",
            opacity: ".9"
          }}
        >
          No attendance data available.
          <br />
          Your statistics will appear
          after your first successful
          attendance scan.
        </p>

      </div>



      {/* Summary */}

      <div className="summary-container">

        <div className="summary-card">

          <FiCheckCircle />

          <h3>--</h3>

          <p>Present</p>

        </div>


        <div className="summary-card">

          <FiXCircle />

          <h3>--</h3>

          <p>Absent</p>

        </div>


        <div className="summary-card">

          <FiBookOpen />

          <h3>--</h3>

          <p>Total Classes</p>

        </div>

      </div>



      {/* Subject Performance */}

      <div className="section">

        <h3>
          Subject-wise Attendance
        </h3>

        <div className="empty-box">

          <FiBookOpen size={35} />

          <p>

            No subject attendance available.

            <br />

            Complete your first attendance
            scan to view subject-wise statistics.

          </p>

        </div>

      </div>



      {/* Monthly Report */}

      <div className="section">

        <h3>
          Monthly Analytics
        </h3>

        <div className="empty-box">

          <FiBarChart2 size={35} />

          <p>

            Monthly attendance trends
            will appear here once
            attendance records are available.

          </p>

        </div>

      </div>

    </div>

  );

}

export default Statistics;