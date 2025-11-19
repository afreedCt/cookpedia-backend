import DownloadRecipe from "../Models/downloadRecipeModel.js";
import DownloadUserRecipe from "../Models/downloadUserRecipeModel.js";

export const addDownloadRecipeController = async (req, res) => {
  const { id } = req.params;
  const userId = req.userId;
  const { recipeName, recipeImage, recipeCuisine } = req.body;

  try {
    const existingRecipe = await DownloadRecipe.findOne({recipeId:id});

    const existingUserRecipe = await DownloadUserRecipe.findOne({
      recipeId: id,
      userId,
    });

    // console.log(existingRecipe)
    // console.log(existingUserRecipe)
    if (!existingUserRecipe) {
      const newUserRecipe = await DownloadUserRecipe.create({
        recipeId: id,
        recipeName,
        recipeImage,
        userId,
      });
    }

    if (existingRecipe) {
        // console.log("first")
      existingRecipe.count += 1;
      await existingRecipe.save();
      res.status(201).json(existingRecipe)
    } else {
      const newRecipe = await DownloadRecipe.create({
        recipeId: id,
        recipeName,
        recipeImage,
        recipeCuisine,
        count: 1,
      });
      res.status(201).json(newRecipe)
    }
  } catch (error) {
    res.status(401).json(error.message);
    console.log(error.message)
  }
};

export const getUserDownloadList=async(req,res)=>{
   const userId=req.userId

   try {
    const allUserDownloads=await DownloadUserRecipe.find({userId})
    console.log(allUserDownloads)
    res.status(201).json(allUserDownloads)
   } catch (error) {
    res.status(401).json(error.message)
   }
}

export const getDownloadList=async(req,res)=>{
  try {
    
    const allDownloads=await DownloadRecipe.find()
    res.status(201).json(allDownloads)
  } catch (error) {
    res.status(401).json(error.message)
  }
}