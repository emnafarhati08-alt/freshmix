// Routes des ingrédients : toutes les adresses qui commencent par /api/ingredients
import { Router } from 'express';
import { getIngredients } from '../controllers/ingredientController.js';

const router = Router();

// GET /api/ingredients
router.get('/', getIngredients);

export default router;
