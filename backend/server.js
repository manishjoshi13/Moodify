require('dotenv').config()
let app=require('./src/app')
let connectToDB=require('./src/config/database.config')

// routers
let authRouter=require('./src/routes/auth.route')
let songRouter=require('./src/routes/song.route')


connectToDB()
app.listen(3000,()=>{
    console.log("listening")
})

app.use('/api/auth',authRouter)
app.use('/api/song',songRouter)