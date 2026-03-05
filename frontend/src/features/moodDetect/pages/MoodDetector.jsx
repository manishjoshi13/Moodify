import React, { useRef, useState, useEffect } from "react";
import { FaceMesh } from "@mediapipe/face_mesh";
import { Camera } from "@mediapipe/camera_utils";
import { useNavigate } from "react-router-dom";
import "../styles/mood.scss";
import { detectMood } from "../utils/utils";
import Navbar from "../../../components/Navbar";

const MoodDetector = () => {
  const videoRef = useRef(null);
  const [cameraOn, setCameraOn] = useState(false);
  const [mood, setMood] = useState("Not Detected");
  const faceMeshRef = useRef(null);
  const cameraRef = useRef(null);
  const latestLandmarks = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const faceMesh = new FaceMesh({
      locateFile: (file) =>
        `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`,
    });

    faceMesh.setOptions({
      maxNumFaces: 1,
      refineLandmarks: true,
      minDetectionConfidence: 0.8,
      minTrackingConfidence: 0.8,
    });

    faceMesh.onResults((results) => {
      if (results.multiFaceLandmarks?.length > 0) {
        latestLandmarks.current = results.multiFaceLandmarks[0];
      }
    });

    faceMeshRef.current = faceMesh;
  }, []);

  // Auto-save mood whenever it changes
  useEffect(() => {
    if (mood && mood !== "Not Detected") {
      localStorage.setItem("mood", mood);
    }
  }, [mood]);

  const startCamera = () => {
    if (!faceMeshRef.current) return;

    cameraRef.current = new Camera(videoRef.current, {
      onFrame: async () => {
        await faceMeshRef.current.send({ image: videoRef.current });
      },
      width: 640,
      height: 480,
    });

    cameraRef.current.start();
    setCameraOn(true);
  };

  const stopCamera = () => {
  if (cameraRef.current) {
    cameraRef.current.stop(); // stops Mediapipe loop
    setCameraOn(false);

    // Stop the actual webcam stream to turn off the light
    const stream = videoRef.current?.srcObject;
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null; // clear video element
    }
  }
};

  return (
    <>
      <Navbar />

      <div className="mood-app">
        <div className="mood-container">
          <div className="header">
            <h1>AI Mood Detector</h1>
            <p>Real-time facial emotion analysis</p>
          </div>

          <div className="camera-section">
            <div className={`video-wrapper ${cameraOn ? "active" : ""}`}>
              <video ref={videoRef} autoPlay playsInline />
              {cameraOn && <div className="live-indicator">● LIVE</div>}
            </div>
          </div>

          <div className="controls">
            {!cameraOn ? (
              <button className="btn primary" onClick={startCamera}>
                Start Camera
              </button>
            ) : (
              <button className="btn danger" onClick={stopCamera}>
                Stop Camera
              </button>
            )}

            <button
              className="btn detect"
              onClick={() =>
                detectMood({ setMood, latestLandmarks })
              }
              disabled={!cameraOn}
            >
              Detect Mood
            </button>

            <button
              className="btn playlist"
              onClick={() => navigate("/playlist")}
              disabled={mood === "Not Detected"}
            >
              Get Your Playlist 🎵
            </button>
          </div>

          <div className="mood-display">
            <h3>Current Mood</h3>
            <div className="mood-result">{mood}</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MoodDetector;