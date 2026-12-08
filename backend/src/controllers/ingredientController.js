// Controller des ingrédients : utilisé par "Créer ma salade" (et plus tard "Créer mon jus").
import db from '../db.js';

// GET /api/ingredients : liste des ingrédients actifs
// Chaque ingrédient a un type : base, vegetable, fruit, protein, topping ou sauce.
export async function getIngredients(req, res) {
  try {
    const [ingredients] = await db.query(
      `SELECT i.id, i.ingredient_type, i.name_fr, i.name_ar, i.image_url,
              i.price_per_portion, i.portion_g,
              i.calories, i.carbs_g, i.protein_g, i.fat_g, i.fibre_g,
              i.in_juice, i.color_hex,
              -- les allergènes de l'ingrédient, collés en un texte : "Poisson,Soja"
              GROUP_CONCAT(a.name_fr) AS allergens_fr,
              GROUP_CONCAT(a.name_ar) AS allergens_ar
       FROM ingredients i
       LEFT JOIN ingredient_allergens ia ON ia.ingredient_id = i.id
       LEFT JOIN allergens a             ON a.id = ia.allergen_id
       WHERE i.is_active = 1
       GROUP BY i.id
       ORDER BY i.ingredient_type, i.id`
    );

    // On transforme le texte "Poisson,Soja" en tableau ["Poisson", "Soja"]
    ingredients.forEach((ingredient) => {
      ingredient.allergens_fr = ingredient.allergens_fr ? ingredient.allergens_fr.split(',') : [];
      ingredient.allergens_ar = ingredient.allergens_ar ? ingredient.allergens_ar.split(',') : [];
    });

    res.json(ingredients);
  } catch (error) {
    console.error('Erreur getIngredients :', error.message);
    res.status(500).json({ message: 'Erreur serveur' });
  }
}
