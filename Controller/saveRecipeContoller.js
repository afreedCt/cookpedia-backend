import saveRecipe from "../Models/saveRecipeModel.js";

export const addToSaveRecipeController=async(req,res)=>{
    const {recipeId}=req.params
    const userId=req.userId
    const {recipeImage,recipeName}=req.body

    try {
       const existingRecipe=await saveRecipe.findOne({recipeId,userId}) 
       console.log(existingRecipe)
       if(existingRecipe){
        res.status(406).json("Recipe already in your collection")
       }else{
        const savedRecipe=await saveRecipe.create({recipeId,userId,recipeImage,recipeName})
        res.status(201).json(savedRecipe)
       }
    } catch (error) {
        res.status(401).json(error.message)
    }
}

export const userSavedRecipeController=async(req,res)=>{
    const userId=req.userId
    try {
        const savedRecipes=await saveRecipe.find({userId})
        res.status(201).json(savedRecipes)
    } catch (error) {
        res.status(401).json(error.message)
    }
}

export const deleteSavedRecipeContoller=async(req,res)=>{
    const {id}=req.params
    try {
        const deletedRecipe=await saveRecipe.findByIdAndDelete({_id:id})
        res.status(201).json(deletedRecipe)
    } catch (error) {
        res.status(401).json(error.message)
    }
}