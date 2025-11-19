import Recipe from "../Models/recipeModel.js";

export const getAllRecipesController=async(req,res)=>{
    try {
        const recipes=await Recipe.find()
        res.status(201).json({success:true,message:"Successfully geting all recipes ",recipes})
    } catch (error) {
        console.log("error to get all recipes : ",error.message)
        res.status(501).json({success:false,message:"error to get all recipes ",err:error.message})
    }
}

export const getOneRecipeContoller=async(req,res)=>{
    const {id}=req.params
    try {
        const recipe=await Recipe.findOne({_id:id})
        if(!recipe){
            return res.status(401).json("Recipe is not found")
        }
        res.status(201).json(recipe)
    } catch (error) {
        res.status(401).json(error.message)
    }
}
export const getRelatedRecipeContoller=async(req,res)=>{
    const {cuisine}=req.query
    try {
        const recipes=await Recipe.find({cuisine})
        res.status(201).json(recipes)
    } catch (error) {
        res.status(401).json(error.message)
    }
}

export const addRecipeController=async(req,res)=>{
    const {name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType}=req.body
    try {
        const existingRecipe=await Recipe.findOne({name})
        if(existingRecipe){
            return res.status(406).json(existingRecipe)
        }else{
            const newRecipe=await Recipe.create({name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType})
            res.status(201).json(newRecipe)
        }

    } catch (error) {
        res.status(401).json(error.message)
    }
}