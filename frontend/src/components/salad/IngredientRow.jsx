// Ligne d'un ingrédient (blocs Toppings et Sauces).
// mode 'toggle' → case à cocher (plusieurs choix)
// mode 'single' → bouton radio (un seul choix)
import { useLanguage } from '../../context/LanguageContext';
import { formatPrice } from '../../utils/formatPrice';
import IngredientPicture from './IngredientPicture';

function IngredientRow({ ingredient, mode, quantity, onChoose }) {
  const { lang, t } = useLanguage();
  const selected = quantity > 0;

  return (
    // Un <label> : cliquer n'importe où sur la ligne coche la case
    <label
      className={`flex items-center gap-3 rounded-2xl border-2 p-2 cursor-pointer ${
        selected ? 'border-fm-leaf bg-fm-mint/40' : 'border-fm-band'
      }`}
    >
      <IngredientPicture ingredient={ingredient} className="w-12 h-12 rounded-xl shrink-0" />

      <div className="flex-1">
        <p className="font-semibold text-fm-deep text-sm">
          {lang === 'ar' ? ingredient.name_ar : ingredient.name_fr}
        </p>
        <p className="text-xs text-gray-500">
          +{formatPrice(ingredient.price_per_portion, t('currency'))} · {ingredient.calories} kcal
        </p>
      </div>

      <input
        type={mode === 'single' ? 'radio' : 'checkbox'}
        name={ingredient.ingredient_type}
        checked={selected}
        // onClick (et pas onChange) : un bouton radio déjà coché ne déclenche pas onChange,
        // or on veut pouvoir recliquer dessus pour retirer la sauce
        onClick={onChoose}
        readOnly
        className="w-5 h-5 accent-fm-deep"
      />
    </label>
  );
}

export default IngredientRow;
