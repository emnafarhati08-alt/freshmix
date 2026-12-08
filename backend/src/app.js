// app.js : on configure l'application Express (réglages + routes).
import express from 'express';
import cors from 'cors';
import db from './db.js';
import productRoutes from './routes/productRoutes.js';
import ingredientRoutes from './routes/ingredientRoutes.js';
import recipeRoutes from './routes/recipeRoutes.js';
import authRoutes from './routes/authRoutes.js';
import { notFound } from './middleware/errorHandler.js';

const app = express();

// Autorise le front-end React à appeler cette API
app.use(cors({ origin: process.env.CLIENT_URL }));

// Permet de lire le JSON envoyé par le front-end (ex. formulaire de connexion)
app.use(express.json());

// Route de test : vérifie que le serveur ET la base de données répondent
app.get('/api/health', async (req, res) => {
  try {
    await db.query('SELECT 1');
    res.json({ status: 'ok', database: 'connectée' });
  } catch (error) {
    res.status(500).json({ status: 'erreur', database: error.message });
  }
});

// Routes des produits : toutes les adresses qui commencent par /api/products
app.use('/api/products', productRoutes);

// Routes des ingrédients (pour les configurateurs Salade et Jus)
app.use('/api/ingredients', ingredientRoutes);

// Recettes suggérées (ex. jus populaires)
app.use('/api/recipes', recipeRoutes);

// Inscription, connexion et profil
app.use('/api/auth', authRoutes);

// Si aucune route ne correspond : erreur 404
app.use(notFound);

export default app;
