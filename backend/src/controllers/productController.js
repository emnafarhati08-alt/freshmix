// Un "controller" contient ce que fait une route : ici, lire les produits.
import db from '../db.js';

// GET /api/products : liste des produits actifs
export async function getProducts(req, res) {
  try {
    // db.query renvoie [lignes, infos] : on garde seulement les lignes
    // On joint le producteur (LEFT JOIN : le produit reste même sans producteur)
    const [products] = await db.query(
      `SELECT p.id, p.category_id, p.name_fr, p.name_ar, p.description_fr, p.description_ar,
              p.price, p.unit, p.origin, p.image_url, p.badge_fr, p.badge_ar, p.portion_options,
              p.stock_quantity, pr.name AS producer_name
       FROM products p
       LEFT JOIN producers pr ON pr.id = p.producer_id
       WHERE p.is_active = 1
       ORDER BY p.id`
    );

    // "0.5,1,2" → [0.5, 1, 2] : plus pratique pour React
    products.forEach((product) => {
      product.portion_options = product.portion_options.split(',').map(Number);
    });
    res.json(products); // on renvoie la liste au format JSON
  } catch (error) {
    console.error('Erreur getProducts :', error.message);
    res.status(500).json({ message: 'Erreur serveur' });
  }
}

// GET /api/products/categories : les catégories (pour les filtres de la boutique)
export async function getCategories(req, res) {
  try {
    const [categories] = await db.query('SELECT id, slug, name_fr, name_ar FROM categories ORDER BY id');
    res.json(categories);
  } catch (error) {
    console.error('Erreur getCategories :', error.message);
    res.status(500).json({ message: 'Erreur serveur' });
  }
}

// GET /api/products/producers : les producteurs partenaires (carte de traçabilité)
export async function getProducers(req, res) {
  try {
    const [producers] = await db.query('SELECT id, name, region FROM producers ORDER BY id');
    res.json(producers);
  } catch (error) {
    console.error('Erreur getProducers :', error.message);
    res.status(500).json({ message: 'Erreur serveur' });
  }
}
