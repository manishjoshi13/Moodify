let mongoose=require('mongoose')

let userSchema=new mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
    
    },
    password:{
        type:String,
        required:true,
        select:false
    }
})

let userModel=mongoose.model('users',userSchema)
module.exports=userModel