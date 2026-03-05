let jwt=require('jsonwebtoken')
let bcrypt=require('bcrypt')
let userModel=require('../models/user.schema')
const redis = require('../config/cache')



// @route  /api/auth/register
// @method post
async function registerController(req,res){
    let {username,email,password}=req.body
    let checkUser=await userModel.findOne({$or:[{username},{email}]})
    if(checkUser){
        return res.status(409).json({msg:'user already exists'})
    }
    let hashedPass=await bcrypt.hash(password,12)
    let user=await userModel.create({username,email,password:hashedPass})
    let id=user._id
    let token=jwt.sign({id},process.env.JWT_SECRET,{expiresIn:'2d'})
    res.cookie("token",token)
    res.status(201).json({msg:"user created successfully ",user})
 

}


// @route  /api/auth/login
// @method post
async function loginController(req,res){
    let {usernameEmail,password}=req.body
    let user=await userModel.findOne({$or:[{username:usernameEmail},{email:usernameEmail}]}).select("+password")
    if(!user){
        return res.status(400).json({msg:'invalid credentials'})
    }
    let checkPass=await bcrypt.compare(password,user.password)
    if(!checkPass){
        return res.status(400).json({msg:"wrong password"})
    }

    let id=user._id
    const userObj = user.toObject();
    delete userObj.password;
    let token=jwt.sign({id},process.env.JWT_SECRET,{expiresIn:'2d'})
    res.cookie("token",token)
    res.status(201).json({msg:"user logged in successfully ",user:userObj})
}


// @route  /api/auth/logout
// @method post
async function logoutController(req,res){
    let token=req.cookies.token
    await redis.set(token,Date.now().toString())
    res.cookie("token","")
    res.status(200).json({msg:"logout successful"})
}



// @route  /api/auth/getme
// @method get
async function getMeController(req,res){
    let userId=req.user.id
    let user=await userModel.findOne({_id:userId})
    if(!user){
        return res.status(400).json({msg:"user does not exist"})
    }
    return res.status(200).json({msg:"user details fetched",user})
}

module.exports={registerController,loginController,logoutController,getMeController}