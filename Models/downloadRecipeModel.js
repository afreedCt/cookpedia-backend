import mongoose from "mongoose";

const downloadRecipeSchema=new mongoose.Schema({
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
    recipeCuisine:{
        type:String,
        required:true
    },
    count:{
        type:Number,
        required:true
    },
})

const DownloadRecipe=mongoose.model("Downloads",downloadRecipeSchema)

export default DownloadRecipe