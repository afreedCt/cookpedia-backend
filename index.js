import dotenv from "dotenv";
dotenv.config();
import connectDB from "./Db/dbConnect.js";
connectDB()
import cors from 'cors'
import express from "express";
import router from "./Routes/router.js";

const app=express()

app.use(cors())
app.use(express.json({limit:"50mb"}))

app.use('/api',router)

const PORT=process.env.PORT || 3000

app.listen(PORT,()=>console.log(`server running in ${PORT}`))

// app.get('/',(req,res)=>{
//     res.status(201).send('<h1 style="color:red">Server is runnning</h1>')
// })