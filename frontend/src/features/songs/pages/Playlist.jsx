import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Song from "../components/Song";
import Player from "../components/Player";
import "../styles/playlist.css";
import useSongs from "../hooks/useSong";
import Navbar from "../../../components/Navbar";

const Playlist = () => {
  const navigate = useNavigate();
  const { getSongs } = useSongs();

  const [songs, setSongs] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef(null);

  // 🔥 Fetch songs by mood
  useEffect(() => {
    const mood = localStorage.getItem("mood");

    if (!mood) {
      navigate("/detect");
      return;
    }

    async function fetchSongs() {
      try {
        const res = await getSongs(mood);
        setSongs(res);
      } catch (err) {
        console.error("Error fetching songs:", err);
      }
    }

    fetchSongs();
  }, []);

  const playSong = (index) => {
    setCurrentIndex(index);
    setIsPlaying(true);
  };

  const nextSong = () => {
    setCurrentIndex((prev) =>
      prev === songs.length - 1 ? 0 : prev + 1
    );
  };

  const prevSong = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? songs.length - 1 : prev - 1
    );
  };

  return (
    <>
      <Navbar />

      <div className="playlist-app">
        <div className="playlist-header">
          <h1>{localStorage.getItem("mood")} Vibes</h1>
          <p>
            Curated tracks that amplify your energy and elevate your mood.
          </p>
        </div>

        <div className="songs-grid">
          {songs.map((song, index) => (
            <Song
              key={index}
              song={{
                title: song.title,
                artist: "Moodify",
                imgUrl: song.imgUrl,
                url: song.url,
              }}
              onClick={() => playSong(index)}
              isActive={index === currentIndex}
            />
          ))}
        </div>

        {currentIndex !== null && songs.length > 0 && (
          <Player
            song={{
              title: songs[currentIndex].title,
              imgUrl: songs[currentIndex].imgUrl,
              url: songs[currentIndex].url,
            }}
            audioRef={audioRef}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
            nextSong={nextSong}
            prevSong={prevSong}
          />
        )}
      </div>
    </>
  );
};

export default Playlist;