import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/Home.css";

const Home = () => {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate("/detect");
  };

  return (
    <div className="home-app">
      <Navbar />

      <section className="hero-section">
        <div className="hero-left">
          <h1>
            Feel the Music <br />
            <span>That Feels You 🎧</span>
          </h1>
          <p>
            Moodify detects your facial expression through your camera
            and instantly generates a playlist that matches your vibe. <br />
            No typing. No searching. Just emotions → music.
          </p>

          <button className="primary-btn" onClick={handleStart}>
            Start Mood Detection
          </button>
        </div>
      </section>

      <section className="features-section">
        <div className="feature-card">
          <h3>🎥 Real-Time Detection</h3>
          <p>
            Uses AI to analyze your facial expressions instantly.
          </p>
        </div>

        <div className="feature-card">
          <h3>🎵 Smart Playlists</h3>
          <p>
            Automatically curates songs based on your detected mood.
          </p>
        </div>

        <div className="feature-card">
          <h3>⚡ Instant Vibes</h3>
          <p>
            Switch moods? Get a new playlist in seconds.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;