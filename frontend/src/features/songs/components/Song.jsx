import React from "react";

const Song = ({ song, onClick, isActive }) => {
  return (
    <div
      className={`song-card ${isActive ? "active-song" : ""}`}
      onClick={onClick}
    >
      <div className="poster">
    
        <img src={song.imgUrl} alt={song.title} />
        <div className="play-overlay">▶</div>
      </div>

      <div className="song-info">
        <h4>{song.title}</h4>
        
      </div>
    </div>
  );
};

export default Song;