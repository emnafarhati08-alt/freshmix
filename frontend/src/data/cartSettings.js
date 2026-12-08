// Réglages de la page Panier.

// "Un petit plus gourmand ?" : douceurs proposées en plus (pas dans la base pour l'instant)
export const EXTRAS = [
  { id: 'pain', price: 1.5, image: '/images/extras/pain.jpg' },
  { id: 'cookie', price: 3.2, image: '/images/extras/cookie.jpg' },
  { id: 'compote', price: 2.5, image: '/images/extras/compote.jpg' },
];

// Modes de réception et frais (en DT)
export const DELIVERY_MODES = [
  { id: 'pickup', fee: 0 },   // Click & Collect : gratuit
  { id: 'delivery', fee: 4 }, // Livraison vélo
];

// Créneaux de retrait proposés dans la liste déroulante
export const PICKUP_SLOTS = ['asap', '12:30', '13:00', '18:30', '19:30'];
