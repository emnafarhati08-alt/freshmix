// Réglages de "Créer mon jus".
// Les fruits, légumes et boosters viennent de MySQL (in_juice = 1).
// Ici : les choix fixes de la page (format, base liquide, texture) et les règles.

// 1. Formats de bouteille : le prix du jus dépend seulement du format
export const FORMATS = [
  { id: 330, price: 6.5 },
  { id: 500, price: 8.9 },
];

// Consigne de la bouteille en verre (rendue quand on ramène la bouteille)
export const DEPOSIT = 0.5;

// 2. Bases liquides (toutes incluses dans le prix)
export const LIQUIDS = ['pure', 'coconut', 'almond'];

// 3. Textures (toutes incluses dans le prix)
export const TEXTURES = ['light', 'smoothie', 'shot'];

// Les boutons − et + changent le pourcentage de 10 en 10.
// Le mix doit faire exactement 100 % pour être ajouté au panier.
export const STEP = 10;

// Recettes proposées en raccourci en haut de la page (id dans suggested_recipes)
export const QUICK_RECIPES = [3, 1];
