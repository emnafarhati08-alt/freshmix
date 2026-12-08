// Routes des recettes suggérées : /api/recipes
import { Router } from 'express';
import { getRecipes } from '../controllers/recipeController.js';

const router = Router();

// GET /api/recipes?type=juice
router.get('/', getRecipes);

export default router;
