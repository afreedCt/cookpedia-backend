import mongoose, { mongo } from "mongoose";

const saveSchema=new mongoose.Schema({
    userId:{
        type:mongoose.Types.ObjectId,
        ref:"User",
        required:true
    },
    recipeId:{
        type:String,
        required:true
    },
    recipeImage:{
        type:String,
        required:true
    },
    recipeName:{
        type:String,
        required:true
    }
})

const SaveRecipe=new mongoose.model("Save",saveSchema)
export default SaveRecipe