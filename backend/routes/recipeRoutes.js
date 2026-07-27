const express = require('express');
const router = express.Router();
const {
  getAllRecipes,
  searchRecipes,
  getRecipesByCategory,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe
} = require('../controllers/recipeController');

// Search & Category routes (must be before :id to prevent matching 'search' or 'category' as ID)
router.get('/search', searchRecipes);
router.get('/category/:category', getRecipesByCategory);

// Main collection routes
router.route('/')
  .get(getAllRecipes)
  .post(createRecipe);

// Single item routes
router.route('/:id')
  .get(getRecipeById)
  .put(updateRecipe)
  .delete(deleteRecipe);

module.exports = router;
