let mongoose =require('mongoose')

let songSchema=new mongoose.Schema({
    url:{
        type:String,
        required:true
    },
    imgUrl:{
        type:String,
        required:true
    },
    title:{
        type:String,
        required:true
    },
    mood:{
        type:String,
        enum:['happy','sad','energetic','neutral'],
        required:true
    }
})

let songModel=mongoose.model('songs',songSchema)
module.exports=songModel