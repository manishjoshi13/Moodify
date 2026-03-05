let express=require('express')
const upload = require('../middleware/upload.middleware')
const { songUpload,fetchSong } = require('../controllers/song.controller')
const authenticate = require('../middleware/authenticate')
let router=express.Router()


// Route /api/song/
router.post('/',upload.single('song'),songUpload)

router.get('/',authenticate,fetchSong)

module.exports=router