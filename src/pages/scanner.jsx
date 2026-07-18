import "./scanner.css";

import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FiArrowLeft,
  FiCamera,
  FiCheckCircle,
} from "react-icons/fi";

function Scanner() {

  const navigate = useNavigate();

  const videoRef = useRef(null);

  const [cameraStarted, setCameraStarted] = useState(false);
  const [attendanceMarked, setAttendanceMarked] = useState(false);
  const [stream, setStream] = useState(null);

  // Start Camera

  const startCamera = async () => {

    try {

      const mediaStream = await navigator.mediaDevices.getUserMedia({

        video: true,

      });

      videoRef.current.srcObject = mediaStream;

      setStream(mediaStream);

      setCameraStarted(true);

    }

    catch (error) {

      alert("Unable to access camera.");

      console.log(error);

    }

  };

  // Mark Attendance

  const markAttendance = () => {

    // Stop camera

    if (stream) {

      stream.getTracks().forEach((track) => track.stop());

    }

    // Show success card

    setAttendanceMarked(true);

    // Redirect after 2 seconds

    setTimeout(() => {

      navigate("/dashboard");

    }, 2000);

  };

  return (

    <div className="scanner">

      {/* Header */}

      <div className="scanner-header">

        <button
          className="back-btn"
          onClick={() => navigate("/dashboard")}
        >

          <FiArrowLeft />

        </button>

        <h2>Scan Attendance</h2>

      </div>

      <p className="scanner-subtitle">

        Point your camera at the attendance QR code.

      </p>

      {/* Camera */}

      <div className="camera-box">

        <video
          ref={videoRef}
          autoPlay
          playsInline
          className="camera-video"
        />

        {/* Scanner Frame */}

        <div className="scanner-frame">

          <div className="corner top-left"></div>

          <div className="corner top-right"></div>

          <div className="corner bottom-left"></div>

          <div className="corner bottom-right"></div>

        </div>

        {/* Placeholder */}

        {!cameraStarted && (

          <div className="camera-placeholder">

            <FiCamera className="camera-icon" />

            <p>Camera Preview</p>

          </div>

        )}

      </div>

      {/* Button / Success */}

      {!attendanceMarked ? (

        <button
          className="camera-btn"
          onClick={cameraStarted ? markAttendance : startCamera}
        >

          {cameraStarted ? "Mark Attendance" : "Start Camera"}

        </button>

      ) : (

        <div className="success-message">

          <h3>✅ Attendance Marked!</h3>

          <p>Returning to Dashboard...</p>

        </div>

      )}

      {/* Tips */}

      <div className="tips">

        <h3>Tips</h3>

        <p>

          <FiCheckCircle />

          Keep the QR code inside the frame.

        </p>

        <p>

          <FiCheckCircle />

          Ensure good lighting.

        </p>

        <p>

          <FiCheckCircle />

          Hold your phone steady.

        </p>

      </div>

    </div>

  );

}

export default Scanner;