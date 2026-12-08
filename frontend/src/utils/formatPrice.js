// Affiche un prix comme dans la maquette : 14.8 → "14,800 DT"
// (3 chiffres après la virgule, car 1 dinar = 1000 millimes)
export function formatPrice(price, currency) {
  return price.toFixed(3).replace('.', ',') + ' ' + currency;
}
