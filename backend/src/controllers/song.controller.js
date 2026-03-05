let songModel = require("../models/song.schema");
let id3=require('node-id3');
const imagekit = require("../services/imagekit");


async function songUpload(req, res) {
  const { mood } = req.body;
  const songBuffer = req.file.buffer;

  const tags = await id3.read(songBuffer);

  const [songFile, posterFile] = await Promise.all([
    imagekit.upload({
      file: songBuffer.toString("base64"), // ✅ convert to base64
      fileName: `${tags.title}.mp3`,
      folder: "/moodify/songs"
    }),
    imagekit.upload({
      file: tags.image.imageBuffer.toString("base64"), // ✅ convert
      fileName: `${tags.title}.jpeg`,
      folder: "/moodify/posters"
    })
  ]);

  const song = await songModel.create({
    title: tags.title,
    imgUrl: posterFile.url,
    url: songFile.url,
    mood
  });

  res.status(201).json({ msg: "song created", song });
}
async function fetchSong(req,res){
    

    let {mood}=req.query
    
    if(!mood){
      return res.status(200).json({msg:"mood not set"})
    }
  const songs = await songModel.aggregate([
      { $match: { mood: mood } },   // 1️⃣ filter by mood
      { $sample: { size: 6 } }     // 2️⃣ pick 10 random
    ]);
    
    return res.status(200).json({
      msg:"fetched Successfully",
      songs
    })
    
    

}

module.exports={songUpload,fetchSong}