let jwt=require('jsonwebtoken')

const redis = require('../config/cache')

async function authenticate(req,res,next){
    let token=req.cookies?.token
    if(!token){
        return res.status(400).json({
            msg:"not authenticated"
        })
    }
    
    let blackListed=await redis.get(token)
    if(blackListed){
        return res.status(401).json({
            msg:"unauthorised invalid token"
        })
    }
    let decoded
    try{
        decoded=jwt.verify(token,process.env.JWT_SECRET)
    }
    catch(err){
        return res.status(401).json({
            msg:"unauthorised invalid token"
        })
    }
    req.user=decoded
    next()

}
module.exports=authenticate