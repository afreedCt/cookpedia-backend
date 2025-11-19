import mongoose from "mongoose";

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    profile:{
        type:String,
    },
    role:{
        type:String,
        required:true,
        default:"User"
    },
})

const User=mongoose.model('User',userSchema)

export default User