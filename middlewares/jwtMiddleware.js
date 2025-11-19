import jwt from "jsonwebtoken";

const jwtMiddleware=(req,res,next)=>{
    console.log("inside jwt middleware")
    const token=req.headers['authorization'].split(" ")[1]

    try {
        const jwtResponse=jwt.verify(token,process.env.JWT_SECRET)
        // console.log(jwtResponse)
        req.userId=jwtResponse.userId
        next()
    } catch (error) {
        res.status(401).json(error.message)
    }
}

export default jwtMiddleware