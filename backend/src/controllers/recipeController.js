// Controller des recettes suggérées (table suggested_recipes).
import db from '../db.js';

// GET /api/recipes?type=juice  (ou ?type=salad)
// Renvoie chaque recette avec la liste de ses ingrédients :
//   { id, name_fr, ..., items: [ { ingredient_id, quantity }, ... ] }
// Pour un jus, quantity = pourcentage de la bouteille.
export async function getRecipes(req, res) {
  try {
    const type = req.query.type === 'salad' ? 'salad' : 'juice';

    // 1) les recettes ("?" = valeur remplacée par mysql2, protège des injections SQL)
    const [recipes] = await db.query(
      `SELECT id, recipe_type, name_fr, name_ar, description_fr, description_ar, image_url
       FROM suggested_recipes
       WHERE recipe_type = ?
       ORDER BY id`,
      [type]
    );

    // 2) tous leurs ingrédients en une seule requête
    const [items] = await db.query(
      `SELECT ri.recipe_id, ri.ingredient_id, ri.quantity
       FROM suggested_recipe_items ri
       JOIN suggested_recipes r ON r.id = ri.recipe_id
       WHERE r.recipe_type = ?`,
      [type]
    );

    // 3) on range chaque ingrédient dans sa recette
    recipes.forEach((recipe) => {
      recipe.items = items
        .filter((item) => item.recipe_id === recipe.id)
        .map((item) => ({ ingredient_id: item.ingredient_id, quantity: Number(item.quantity) }));
    });

    res.json(recipes);
  } catch (error) {
    console.error('Erreur getRecipes :', error.message);
    res.status(500).json({ message: 'Erreur serveur' });
  }
}
