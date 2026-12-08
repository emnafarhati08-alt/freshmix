// CartContext : le PANIER, partagé par toutes les pages (comme LanguageContext).
// N'importe quel composant peut écrire :
//   const { items, addItem, removeItem, setItemQuantity, count, subtotal } = useCart();
//
// Un article du panier ressemble à ceci :
//   { key: 'salad-1712...', kind: 'salad', name: 'Ma salade', price: 13.8, quantity: 1,
//     image: '/images/...', details: { ... } }
// kind = 'salad', 'juice', 'product' (boutique) ou 'extra' (dessert, pain...)
import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext();

// Lit le panier sauvegardé dans le navigateur (vide s'il n'y en a pas)
function loadCart() {
  try {
    return JSON.parse(localStorage.getItem('cart')) || [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart);

  // À chaque changement, on sauvegarde : le panier survit au rechargement de la page
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  // Ajoute un article. Si un article avec la même "key" existe déjà, on augmente sa quantité.
  // (Une salade ou un jus reçoit une key unique, donc chaque création reste séparée.)
  function addItem(item) {
    const existing = items.find((i) => i.key === item.key);
    if (existing) {
      setItemQuantity(item.key, existing.quantity + (item.quantity || 1));
    } else {
      setItems([...items, { ...item, quantity: item.quantity || 1 }]);
    }
  }

  // Retire complètement un article
  function removeItem(key) {
    setItems(items.filter((i) => i.key !== key));
  }

  // Change la quantité (0 ou moins = on retire l'article)
  function setItemQuantity(key, quantity) {
    if (quantity <= 0) {
      removeItem(key);
      return;
    }
    setItems(items.map((i) => (i.key === key ? { ...i, quantity } : i)));
  }

  // Vide le panier (après une commande)
  function clearCart() {
    setItems([]);
  }

  // Nombre d'articles et sous-total (prix × quantité)
  let count = 0;
  let subtotal = 0;
  items.forEach((i) => {
    count += i.quantity;
    subtotal += i.price * i.quantity;
  });

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, setItemQuantity, clearCart, count, subtotal }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
