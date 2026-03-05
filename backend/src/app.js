let express=require('express')
let cookieParser=require('cookie-parser')
let cors=require('cors')

let app=express()
app.use(express.json())
app.use(cookieParser())
app.use(express.urlencoded({extended:true}))
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

module.exports= app