// Une ligne du panier : photo, nom, prix, détails (ingrédients), quantité − 1 +, poubelle.
// Le détail change selon le type : salade, jus ou produit de la boutique.
import { Link } from 'react-router-dom';
import { Flame, ListChecks, Minus, Plus, SlidersHorizontal, Trash2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { formatPrice } from '../../utils/formatPrice';

function CartItem({ item, onQuantity, onRemove }) {
  const { lang, t } = useLanguage();
  const c = t('cartPage');
  const d = item.details || {};

  // Nom d'un ingrédient enregistré dans le panier, dans la langue choisie
  const nameOf = (i) => (lang === 'ar' ? i.name_ar : i.name_fr);

  // Texte des ingrédients : "Laitue, Tomates ×2..." ou "Pomme (40%), Carotte (30%)..."
  let ingredientsText = null;
  if (item.kind === 'salad') {
    ingredientsText = d.ingredients.map((i) => nameOf(i) + (i.quantity > 1 ? ` ×${i.quantity}` : '')).join(', ');
  } else if (item.kind === 'juice') {
    ingredientsText = d.ingredients.map((i) => `${nameOf(i)} (${i.percent}%)`).join(', ');
  }

  // Le nom d'un produit de la boutique existe en 2 langues ; une création a le nom donné par le client
  const title = item.name_ar && lang === 'ar' ? item.name_ar : item.name;

  return (
    <article className="bg-white rounded-3xl p-5 shadow-sm flex flex-col sm:flex-row gap-5">
      <div className="relative shrink-0">
        <img src={item.image} alt="" className="w-full sm:w-32 h-32 rounded-2xl object-cover" />
        <span className="absolute top-2 start-2 bg-fm-deep/80 text-white text-[10px] font-semibold rounded-full px-2 py-0.5">
          {c.kinds[item.kind]}
        </span>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-fm-deep">{title}</h2>
            {item.kind === 'juice' && (
              <p className="text-xs font-semibold text-fm-orange uppercase">
                {c.juiceBottle} • {d.format} ML
              </p>
            )}
            {item.kind === 'product' && <p className="text-xs text-gray-500">{d.portionLabel}</p>}
          </div>
          <p className="text-2xl font-extrabold text-fm-deep whitespace-nowrap">
            {formatPrice(item.price * item.quantity, t('currency'))}
          </p>
        </div>

        {/* Petites pastilles : kcal, protéines, fibres */}
        {d.kcal !== undefined && (
          <div className="flex flex-wrap gap-1.5 mt-2 text-xs">
            <span className="flex items-center gap-1 bg-fm-mint text-fm-deep rounded-full px-2 py-0.5">
              <Flame size={12} /> {d.kcal} kcal
            </span>
            {d.protein !== undefined && (
              <span className="bg-fm-lime text-fm-deep rounded-full px-2 py-0.5">{d.protein}g {c.protein}</span>
            )}
            {d.fibre !== undefined && (
              <span className="bg-fm-sand text-fm-deep rounded-full px-2 py-0.5">{d.fibre}g {c.fibre}</span>
            )}
          </div>
        )}

        {ingredientsText && (
          <div className="bg-fm-mint/60 rounded-2xl p-3 mt-3">
            <p className="flex items-center gap-1 text-xs text-gray-600">
              <ListChecks size={13} /> {item.kind === 'juice' ? c.pressedWith : c.selectedIngredients}
            </p>
            <p className="text-sm text-fm-deep mt-1">{ingredientsText}</p>
          </div>
        )}

        {/* Quantité + liens */}
        <div className="flex flex-wrap items-center justify-between gap-3 mt-3">
          <div className="flex items-center gap-3 border border-fm-pale rounded-full px-1 py-1">
            <button onClick={() => onQuantity(item.quantity - 1)} aria-label={c.less} className="w-7 h-7 rounded-full hover:bg-fm-mint flex items-center justify-center">
              <Minus size={14} />
            </button>
            <span className="font-bold w-4 text-center">{item.quantity}</span>
            <button onClick={() => onQuantity(item.quantity + 1)} aria-label={c.more} className="w-7 h-7 rounded-full hover:bg-fm-mint flex items-center justify-center">
              <Plus size={14} />
            </button>
          </div>

          <div className="flex items-center gap-4">
            {(item.kind === 'salad' || item.kind === 'juice') && (
              <Link
                to={item.kind === 'salad' ? '/salade' : '/jus'}
                className="flex items-center gap-1 text-xs font-semibold text-fm-leaf hover:underline"
              >
                <SlidersHorizontal size={13} /> {item.kind === 'salad' ? c.editSalad : c.editJuice}
              </Link>
            )}
            <button onClick={onRemove} aria-label={c.remove} className="text-gray-400 hover:text-fm-orange">
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default CartItem;
