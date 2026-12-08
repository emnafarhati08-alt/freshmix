// Carte d'un panier de la semaine (Panier Jus & Vitalité, Panier Salade & Famille).
import { ShoppingBag, CupSoda, Utensils } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';

function BasketCard({ basket }) {
  const { t } = useLanguage();
  const b = t('shop').baskets[basket.id];
  const { addItem } = useCart();

  function handleAdd() {
    addItem({
      key: `basket-${basket.id}`,
      kind: 'product',
      name: b.name,
      price: basket.price,
      image: basket.image,
      details: { portionLabel: b.badge },
    });
  }

  return (
    <article className="bg-white rounded-3xl p-4 shadow-sm flex flex-col sm:flex-row gap-4">
      <div className="relative sm:w-56 shrink-0">
        <img src={basket.image} alt="" className="w-full h-44 object-cover rounded-2xl" />
        <span className={`absolute top-2 start-2 text-[11px] font-semibold rounded-full px-2.5 py-0.5 ${basket.dark ? 'bg-fm-deep text-white' : 'bg-fm-peach text-fm-deep'}`}>
          {b.badge}
        </span>
      </div>
      <div className="flex flex-col">
        <p className={`flex items-center gap-1 text-xs font-bold uppercase ${basket.dark ? 'text-fm-leaf' : 'text-fm-orange'}`}>
          {basket.dark ? <Utensils size={13} /> : <CupSoda size={13} />} {b.kicker}
        </p>
        <h3 className="text-xl font-bold text-fm-deep mt-1">{b.name}</h3>
        <p className="text-xs text-gray-600 mt-1 flex-1">{b.text}</p>
        <div className="flex items-end justify-between gap-3 mt-3">
          <div>
            <p className="text-xs text-gray-400 line-through">{formatPrice(basket.oldPrice, t('currency'))}</p>
            <p className="text-2xl font-extrabold text-fm-deep whitespace-nowrap">{formatPrice(basket.price, t('currency'))}</p>
          </div>
          <button
            onClick={handleAdd}
            className={`flex items-center gap-2 text-white text-sm font-semibold rounded-full px-5 py-3 ${basket.dark ? 'bg-fm-deep hover:bg-fm-leaf' : 'bg-fm-orange hover:brightness-95'}`}
          >
            <ShoppingBag size={16} /> {t('shop').orderBasket}
          </button>
        </div>
      </div>
    </article>
  );
}

export default BasketCard;
