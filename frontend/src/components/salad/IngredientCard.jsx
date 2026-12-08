// Grande carte d'un ingrédient (blocs Base, Légumes et Protéines).
// En bas de la carte :
//   - mode 'single' ou 'toggle' : un bouton Choisir / Choisi
//   - mode 'counter'            : un compteur  −  1  +
// canAdd = false → le bouton + est désactivé (maximum atteint)
import { Check, Minus, Plus } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { formatPrice } from '../../utils/formatPrice';
import IngredientPicture from './IngredientPicture';

function IngredientCard({ ingredient, mode, quantity, canAdd, onChoose, onChange }) {
  const { lang, t } = useLanguage();
  const s = t('salad');
  const selected = quantity > 0;

  return (
    <div
      className={`rounded-2xl border-2 p-3 flex flex-col ${
        selected ? 'border-fm-leaf bg-fm-mint/40' : 'border-fm-band bg-fm-cream/50'
      }`}
    >
      {/* Image + badge des calories en bas à droite */}
      <div className="relative">
        <IngredientPicture ingredient={ingredient} className="w-full h-28 rounded-xl" />
        {/* Étiquette "Sélectionné" en haut à gauche, comme la maquette */}
        {selected && (
          <span className="absolute top-2 start-2 bg-fm-deep text-white text-[11px] font-semibold rounded-full px-2 py-0.5">
            {s.selected}
          </span>
        )}
        <span className="absolute bottom-2 end-2 bg-white/90 text-fm-deep text-xs font-semibold rounded-full px-2 py-0.5">
          {ingredient.calories} kcal
        </span>
      </div>

      <h3 className="font-bold text-fm-deep mt-3">
        {lang === 'ar' ? ingredient.name_ar : ingredient.name_fr}
      </h3>
      <p className="text-xs text-gray-500">
        {ingredient.portion_g} g {s.perPortion}
      </p>

      {/* Ligne du bas : prix à gauche, bouton ou compteur à droite */}
      <div className="flex items-center justify-between mt-auto pt-3">
        <span className="text-sm font-bold text-fm-leaf">
          +{formatPrice(ingredient.price_per_portion, t('currency'))}
        </span>

        {mode === 'counter' ? (
          <div className="flex items-center gap-2">
            <button
              onClick={() => onChange(quantity - 1)}
              disabled={quantity === 0}
              aria-label={s.less}
              className="w-7 h-7 rounded-full border border-fm-pale bg-white flex items-center justify-center disabled:opacity-40"
            >
              <Minus size={14} />
            </button>
            <span className="w-4 text-center font-bold">{quantity}</span>
            <button
              onClick={() => onChange(quantity + 1)}
              disabled={!canAdd}
              aria-label={s.more}
              className="w-7 h-7 rounded-full bg-fm-deep text-white flex items-center justify-center disabled:opacity-40"
            >
              <Plus size={14} />
            </button>
          </div>
        ) : (
          <button
            onClick={onChoose}
            className={`flex items-center gap-1 text-sm font-semibold rounded-full px-4 py-1.5 ${
              selected ? 'bg-fm-deep text-white' : 'bg-white border border-fm-pale text-fm-deep'
            }`}
          >
            {selected && <Check size={14} />}
            {selected ? s.chosen : s.choose}
          </button>
        )}
      </div>
    </div>
  );
}

export default IngredientCard;
