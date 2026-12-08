// Une "route" relie une adresse (URL) à une fonction du controller.
import { Router } from 'express';
import { getCategories, getProducers, getProducts } from '../controllers/productController.js';

const router = Router();

// GET /api/products  ("/" ici = "/api/products", voir app.js)
router.get('/', getProducts);

// GET /api/products/categories et /api/products/producers
router.get('/categories', getCategories);
router.get('/producers', getProducers);

export default router;
