import Testimonial from "../Models/testimonialModel.js";

export const addTestimonyController=async(req,res)=>{
    const {name,email,message}=req.body
    try {
        const newTwstmony=new Testimonial({name,email,message})
        await newTwstmony.save()

        res.status(201).json(newTwstmony)
    } catch (error) {
        res.status(401).json(error.message)
    }
}

export const getTestimonyController=async(req,res)=>{
    try {
        const testimonyData=await Testimonial.find({status:"approved"})
        res.status(201).json(testimonyData)
    } catch (error) {
        res.status(401).json(error.message)
    }
}

export const getAllTestimonyController=async(req,res)=>{
    try {
        const testimonyData=await Testimonial.find()
        res.status(201).json(testimonyData)
    } catch (error) {
        res.status(401).json(error.message)
    }
}

export const updateTestimonyController=async(req,res)=>{
    const {id}=req.params
    const {status}=req.query
    try {
        const updatedTestimony=await Testimonial.findByIdAndUpdate({_id:id},{status},{new:true})
        res.status(201).json(updatedTestimony)
    } catch (error) {
        res.status(401).json(error.message)
    }

}
