import mongoose from "mongoose";

const testimonialSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    message:{
        type:String,
        required:true
    },
    status:{
        type:String,
        required:true,
        default:"pending"
    }
},{timestamps:true})

const Testimonial=new mongoose.model("testimonials",testimonialSchema)

export default Testimonial