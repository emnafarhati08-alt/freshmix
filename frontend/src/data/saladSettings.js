// Réglages de "Créer ma salade".
// Les prix des ingrédients viennent de MySQL (price_per_portion) ;
// ici, on garde seulement ce qui n'est pas dans la base.

// Prix du bol vide, en dinars (DT). Total = BOWL_PRICE + prix des ingrédients.
export const BOWL_PRICE = 1;

// Les 5 blocs de la page, dans l'ordre de la maquette.
// "mode" = la façon de choisir dans ce bloc :
//   - 'single'  : un seul choix possible (bouton Choisir / Choisi)
//   - 'toggle'  : on peut en ajouter plusieurs (bouton Choisir / Ajouté, ou case à cocher)
//   - 'counter' : on choisit une quantité avec − et +
// "display" = la façon d'afficher : 'card' (grande carte avec image) ou 'row' (ligne de liste)
// LES RÈGLES (étape 5) :
//   - required : true → il faut choisir dans ce bloc avant de valider (la base)
//   - max      : nombre maximum de portions dans ce bloc (les légumes)
// Dans un bloc 'single' qui n'est pas obligatoire, recliquer sur l'ingrédient le retire.
export const SALAD_GROUPS = [
  { type: 'base', mode: 'single', display: 'card', required: true },
  { type: 'vegetable', mode: 'counter', display: 'card', max: 4 },
  { type: 'protein', mode: 'single', display: 'card' },
  { type: 'topping', mode: 'toggle', display: 'row' },
  { type: 'sauce', mode: 'single', display: 'row' },
];

// Repère pour la barre des calories (barre pleine = 800 kcal, un bon repas complet)
export const KCAL_TARGET = 800;

// Photo du bol dans la colonne de droite
export const BOWL_IMAGE = '/images/ingredients/bol.jpg';
