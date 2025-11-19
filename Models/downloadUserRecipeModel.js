import mongoose from "mongoose";

const downloadUserSchema=new mongoose.Schema({
    recipeId:{
        type:String,
        required:true
    },
    recipeName:{
        type:String,
        required:true
    },
    recipeImage:{
        type:String,
        required:true
    },
    userId:{
        type:String,
        required:true
    }
})

const DownloadUserRecipe=new mongoose.model("DownloadUserRecipes",downloadUserSchema)

export default DownloadUserRecipe