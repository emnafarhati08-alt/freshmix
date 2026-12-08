// Carte d'un produit de la boutique : photo + 2 étiquettes, nom, description,
// choix de la portion (500g | 1kg | 2kg), prix et bouton "Ajouter".
import { useState } from 'react';
import { Check, ShoppingCart } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';
import { portionLabel } from '../../data/shopSettings';

function ProductCard({ product }) {
  const { lang, t } = useLanguage();
  const sh = t('shop');
  const { addItem } = useCart();

  // Portion choisie : par défaut celle du milieu (ex. 1 kg dans 500g | 1kg | 2kg)
  const options = product.portion_options;
  const [quantity, setQuantity] = useState(options[Math.floor(options.length / 2)]);
  const [added, setAdded] = useState(false); // pour afficher "Ajouté ✓" un instant

  const name = lang === 'ar' ? product.name_ar : product.name_fr;
  const price = product.price * quantity;

  function handleAdd() {
    // une ligne de panier par produit ET par portion (1 kg et 2 kg = deux lignes)
    addItem({
      key: `product-${product.id}-${quantity}`,
      kind: 'product',
      name: product.name_fr,
      name_ar: product.name_ar,
      price,
      image: product.image_url,
      details: { portionLabel: portionLabel(quantity, product.unit, t) },
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <article className="bg-white rounded-3xl p-3 shadow-sm flex flex-col">
      <div className="relative">
        <img src={product.image_url} alt="" className="w-full h-36 object-cover rounded-2xl" />
        <span className="absolute top-2 start-2 bg-fm-deep text-white text-[11px] font-semibold rounded-full px-2.5 py-0.5">
          {product.origin}
        </span>
        {product.badge_fr && (
          <span className="absolute top-2 end-2 bg-fm-peach text-fm-deep text-[11px] font-semibold rounded-full px-2.5 py-0.5">
            {lang === 'ar' ? product.badge_ar : product.badge_fr}
          </span>
        )}
      </div>

      <h3 className="text-lg font-bold text-fm-deep mt-3 leading-tight">{name}</h3>
      <p className="text-xs text-gray-600 mt-1 flex-1">
        {lang === 'ar' ? product.description_ar : product.description_fr}
      </p>

      {/* Choix de la portion */}
      <div className="flex items-center justify-between gap-2 bg-fm-mint rounded-full ps-3 pe-1 py-1 mt-3 text-xs">
        <span className="text-gray-600">{sh.portion} :</span>
        <div className="flex gap-1">
          {options.map((q) => (
            <button
              key={q}
              onClick={() => setQuantity(q)}
              className={`rounded-full px-2 py-0.5 ${quantity === q ? 'bg-fm-deep text-white font-bold' : 'text-fm-deep'}`}
            >
              {portionLabel(q, product.unit, t)}
            </button>
          ))}
        </div>
      </div>

      {/* Prix + bouton */}
      <div className="flex items-end justify-between gap-2 mt-3">
        <div>
          <p className="text-[11px] text-gray-500">{sh.priceLabels[product.unit]}</p>
          <p className="text-xl font-extrabold text-fm-deep">{formatPrice(price, t('currency'))}</p>
        </div>
        <button
          onClick={handleAdd}
          className={`flex items-center gap-1.5 text-white text-sm font-semibold rounded-xl px-3 py-2 ${
            added ? 'bg-fm-leaf' : 'bg-fm-orange hover:brightness-95'
          }`}
        >
          {added ? <Check size={15} /> : <ShoppingCart size={15} />} {added ? sh.added : sh.add}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
