import express from 'express'
import { addRecipeController, getAllRecipesController, getOneRecipeContoller, getRelatedRecipeContoller } from '../Controller/recipeController.js'
import { addTestimonyController, getAllTestimonyController, getTestimonyController, updateTestimonyController } from '../Controller/testimonyController.js'
import { getAllUserListController, registerController, updateProfileController } from '../Controller/userController.js'
import { loginController } from '../Controller/userController.js'
import jwtMiddleware from '../middleWares/jwtMiddleware.js'
import { addToSaveRecipeController, deleteSavedRecipeContoller, userSavedRecipeController } from '../Controller/saveRecipeContoller.js'
import { addDownloadRecipeController, getDownloadList, getUserDownloadList } from '../Controller/downloadRecipeController.js'

const router=express.Router()

// recipe Routes
router.get('/all-recipes',getAllRecipesController)
router.get('/single-recipe/:id',jwtMiddleware,getOneRecipeContoller)
router.get('/related-recipes',jwtMiddleware,getRelatedRecipeContoller)

// testimony routes
router.post('/add-testimony',addTestimonyController)
router.get('/all-testimony',getTestimonyController)

// user routes
router.post('/register',registerController)
router.post('/login',loginController)
router.put('/update',jwtMiddleware,updateProfileController)

// saved Recipe routes
router.post('/save/:recipeId',jwtMiddleware,addToSaveRecipeController)
router.get('/saved-recipes',jwtMiddleware,userSavedRecipeController)
router.delete('/saved-recipes/remove/:id',jwtMiddleware,deleteSavedRecipeContoller)

// download routes
router.post('/download/recipe/:id',jwtMiddleware,addDownloadRecipeController)
router.get('/download/recipe',jwtMiddleware,getUserDownloadList)

// Admin routes
router.get('/admin/all-users',jwtMiddleware,getAllUserListController)
router.get('/admin/all-downloads',jwtMiddleware,getDownloadList)
router.get('/admin/all-testimonials',jwtMiddleware,getAllTestimonyController)
router.put('/admin/update-testimony/:id',jwtMiddleware,updateTestimonyController)
router.post('/admin/add-recipe',jwtMiddleware,addRecipeController)


export default router 