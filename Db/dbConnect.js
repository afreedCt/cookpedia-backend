import mongoose from "mongoose";

const connectDB=  ()=>{
    mongoose.connect(process.env.MONGODB_CONNECTION_STRING).then((res)=>{
        console.log("connected to DB")
    }).catch((err)=>{
        console.log("error to connect Db : ",err)
    })
}

export default connectDB