import axios from "axios";

async function getSongs(mood) {
  const res = await axios.get(
    "http://localhost:3000/api/song",
    {
      params: { mood },      // ✅ this sends ?mood=Happy
      withCredentials: true  // ✅ cookies
    }
  );

  return res.data.songs;
}

export {getSongs}