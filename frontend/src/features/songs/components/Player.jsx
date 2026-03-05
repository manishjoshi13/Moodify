import React, { useState, useEffect } from "react";

const Player = ({ song, audioRef, isPlaying, setIsPlaying, nextSong, prevSong }) => {
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  // 🔥 Handle song change
  useEffect(() => {
    if (!song) return;
    const audio = audioRef.current;
    if (!audio) return;

    // Only update src if different
    if (audio.src !== song.url) {
      audio.src = song.url;
      setProgress(0);
    }

    // Force play when song changes and isPlaying is true
    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    }

    const updateProgress = () => setProgress(audio.currentTime);
    const setAudioData = () => setDuration(audio.duration || 0);
    const handleEnd = () => nextSong();

    audio.addEventListener("timeupdate", updateProgress);
    audio.addEventListener("loadedmetadata", setAudioData);
    audio.addEventListener("ended", handleEnd);

    return () => {
      audio.removeEventListener("timeupdate", updateProgress);
      audio.removeEventListener("loadedmetadata", setAudioData);
      audio.removeEventListener("ended", handleEnd);
    };
  }, [song, audioRef, nextSong, isPlaying, setIsPlaying]);

  // 🔥 Play/Pause control (separate)
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }, [isPlaying, audioRef, setIsPlaying]);

  const togglePlay = () => setIsPlaying(prev => !prev);

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = e.target.value;
    setProgress(e.target.value);
  };

  const formatTime = (time) => {
    if (!time) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  if (!song) return null;

  return (
    <div className="player-footer">
      <audio ref={audioRef} />

      <div className="player-left">
        <img src={song.imgUrl} alt={song.title} />
        <h4>{song.title}</h4>
      </div>

      <div className="player-controls">
        <button onClick={prevSong}>⏮</button>
        <button onClick={togglePlay}>{isPlaying ? "⏸" : "▶"}</button>
        <button onClick={nextSong}>⏭</button>
      </div>

      <div className="player-progress">
        <span>{formatTime(progress)}</span>
        <input
          type="range"
          min="0"
          max={duration}
          value={progress}
          onChange={handleSeek}
        />
        <span>{formatTime(duration)}</span>
      </div>
    </div>
  );
};

export default Player;