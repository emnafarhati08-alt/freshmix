// Réglages de la page Boutique.

// "Les Paniers Fraîcheur & Détox de la semaine" : formules toutes prêtes
// (oldPrice = prix si on achetait chaque produit au kilo)
export const BASKETS = [
  { id: 'jus', price: 16.5, oldPrice: 19.5, image: '/images/shop/panier-jus.jpg', dark: false },
  { id: 'salade', price: 19, oldPrice: 22.8, image: '/images/shop/panier-salade.jpg', dark: true },
];

// Écrit une portion lisible : 0.5 kg → "500g", 2 kg → "2 kg", 3 pièces → "×3"
export function portionLabel(quantity, unit, t) {
  if (unit === 'kg') return quantity < 1 ? `${quantity * 1000}g` : `${quantity} kg`;
  if (unit === 'bunch') return `${quantity} ${quantity > 1 ? t('shop').bunches : t('units').bunch}`;
  return `×${quantity}`;
}
