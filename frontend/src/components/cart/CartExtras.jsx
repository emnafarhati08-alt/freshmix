// "Un petit plus gourmand ?" : 3 douceurs à ajouter au panier en un clic.
import { Cookie, Plus } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';
import { EXTRAS } from '../../data/cartSettings';

function CartExtras() {
  const { t } = useLanguage();
  const c = t('cartPage');
  const { addItem } = useCart();

  function add(extra) {
    // key fixe ('extra-pain') : un 2e clic augmente la quantité au lieu de créer une ligne
    addItem({
      key: `extra-${extra.id}`,
      kind: 'extra',
      name: c.extras[extra.id].name,
      price: extra.price,
      image: extra.image,
      details: { portionLabel: c.extras[extra.id].text },
    });
  }

  return (
    <section className="bg-fm-mint rounded-3xl p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-bold text-fm-deep">
            <Cookie size={20} className="text-fm-leaf" /> {c.extrasTitle}
          </h2>
          <p className="text-xs text-gray-600">{c.extrasText}</p>
        </div>
        <span className="shrink-0 bg-fm-lime text-fm-deep text-xs font-semibold rounded-full px-3 py-1">{c.homemade}</span>
      </div>

      <div className="grid gap-3 md:grid-cols-3 mt-4">
        {EXTRAS.map((extra) => (
          <div key={extra.id} className="bg-white rounded-2xl p-3">
            <div className="flex items-center gap-3">
              <img src={extra.image} alt="" className="w-12 h-12 rounded-lg object-cover" />
              <div className="min-w-0">
                <p className="font-semibold text-fm-deep text-sm truncate">{c.extras[extra.id].name}</p>
                <p className="text-[11px] text-gray-500 truncate">{c.extras[extra.id].text}</p>
              </div>
            </div>
            <div className="flex items-center justify-between gap-2 mt-3">
              <span className="font-bold text-fm-deep text-sm">+{formatPrice(extra.price, t('currency'))}</span>
              <button
                onClick={() => add(extra)}
                className="flex items-center gap-1 bg-fm-mint text-fm-deep text-xs font-semibold rounded-full px-3 py-1.5 hover:bg-fm-pale"
              >
                <Plus size={13} /> {c.add}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CartExtras;
