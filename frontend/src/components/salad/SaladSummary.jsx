// Colonne de droite de "Créer ma salade" : "Votre bol en direct".
// Elle ne fait que des calculs et de l'affichage : la salade (chosen, quantityOf)
// et les actions (onRemove, onAdd, onSave) viennent de la page SaladCreator.
import { Bookmark, Info, ShoppingCart, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { formatPrice } from '../../utils/formatPrice';
import { BOWL_IMAGE, KCAL_TARGET } from '../../data/saladSettings';

// Les 4 valeurs nutritionnelles affichées dans les petites cases
const NUTRIENTS = ['protein_g', 'carbs_g', 'fat_g', 'fibre_g'];

function SaladSummary({ chosen, quantityOf, total, message, onRemove, onAdd, onSave }) {
  const { lang, t } = useLanguage();
  const s = t('salad');

  // Nom d'un ingrédient dans la langue choisie
  function nameOf(ingredient) {
    return lang === 'ar' ? ingredient.name_ar : ingredient.name_fr;
  }

  // Additionne une valeur (ex. 'calories') pour tous les ingrédients choisis,
  // en tenant compte du nombre de portions
  function sumOf(field) {
    let sum = 0;
    chosen.forEach((ingredient) => {
      sum += ingredient[field] * quantityOf(ingredient.id);
    });
    return sum;
  }

  const kcal = Math.round(sumOf('calories'));
  // Largeur de la barre verte, en % (au maximum 100 %)
  const kcalPercent = Math.min(100, (kcal / KCAL_TARGET) * 100);

  // Liste des allergènes, sans doublons (ex. deux ingrédients "Poisson" → un seul)
  const allergens = [];
  chosen.forEach((ingredient) => {
    const list = lang === 'ar' ? ingredient.allergens_ar : ingredient.allergens_fr;
    list.forEach((allergen) => {
      if (!allergens.includes(allergen)) allergens.push(allergen);
    });
  });

  // Deux ingrédients choisis à afficher en étiquette sur la photo (comme la maquette)
  const photoLabels = chosen.slice(0, 2);

  return (
    <aside className="bg-white rounded-3xl p-5 shadow-sm self-start lg:sticky lg:top-24">
      {/* Titre + badge */}
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-fm-deep">{s.bowlTitle}</h2>
        <span className="bg-fm-mint text-fm-leaf text-[10px] font-bold rounded-full px-2 py-1">
          {s.bowlBadge}
        </span>
      </div>

      {/* Photo du bol, avec 2 étiquettes d'ingrédients posées dessus */}
      <div className="relative bg-fm-cream rounded-2xl mt-3 py-5 flex justify-center">
        <img
          src={BOWL_IMAGE}
          alt=""
          className="w-44 h-44 rounded-full object-cover border-4 border-white shadow-md"
        />
        {photoLabels.map((ingredient, index) => (
          <span
            key={ingredient.id}
            className={`absolute flex items-center gap-1 bg-white text-[11px] font-medium text-fm-deep rounded-full px-2 py-1 shadow-sm ${
              index === 0 ? 'bottom-3 start-3' : 'top-3 end-3'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-fm-leaf"></span>
            {nameOf(ingredient)}
          </span>
        ))}
      </div>

      {/* Ingrédients choisis, chacun avec une croix pour le retirer */}
      <p className="text-[11px] font-semibold tracking-wide text-gray-500 uppercase mt-4">{s.selectedTitle}</p>
      {chosen.length === 0 ? (
        <p className="text-sm text-gray-500 mt-2">{s.emptyBowl}</p>
      ) : (
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {chosen.map((ingredient) => (
            <li
              key={ingredient.id}
              className="flex items-center gap-1 bg-fm-mint text-fm-deep text-xs rounded-full ps-2.5 pe-1.5 py-1"
            >
              {nameOf(ingredient)}
              {quantityOf(ingredient.id) > 1 && ` ×${quantityOf(ingredient.id)}`}
              <button onClick={() => onRemove(ingredient.id)} aria-label={s.remove} className="hover:text-fm-orange">
                <X size={12} />
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Apport nutritionnel : kcal + barre + 4 cases + allergènes */}
      <div className="bg-fm-cream rounded-2xl p-4 mt-4">
        <div className="flex items-baseline justify-between">
          <p className="text-sm font-bold text-fm-deep">{s.nutritionTitle}</p>
          <p className="text-2xl font-extrabold text-fm-deep">
            {kcal} <span className="text-xs font-medium">kcal</span>
          </p>
        </div>
        <div className="h-2 bg-fm-pale rounded-full mt-2 overflow-hidden">
          <div className="h-full bg-fm-deep rounded-full transition-all" style={{ width: `${kcalPercent}%` }}></div>
        </div>

        <div className="grid grid-cols-4 gap-2 mt-3">
          {NUTRIENTS.map((field) => (
            <div key={field} className="bg-white rounded-xl py-2 text-center">
              <p className="text-[11px] text-gray-500">{s.nutrients[field]}</p>
              <p className="font-bold text-fm-deep">{Math.round(sumOf(field) * 10) / 10}g</p>
            </div>
          ))}
        </div>

        <p className="flex items-start justify-between gap-2 text-xs mt-3">
          <span className="flex items-center gap-1 text-gray-500">
            <Info size={13} /> {s.allergensTitle} :
          </span>
          <span className="font-semibold text-fm-leaf text-end">
            {allergens.length > 0 ? allergens.join(', ') : s.noAllergen}
          </span>
        </p>
      </div>

      {/* Total */}
      <div className="flex items-end justify-between mt-4">
        <div>
          <p className="text-xs text-gray-500">{s.total}</p>
          <p className="text-3xl font-extrabold text-fm-deep">{formatPrice(total, t('currency'))}</p>
        </div>
        <p className="text-[11px] text-gray-500 text-end leading-tight">
          {s.bowlIncluded}
          <br />
          {s.readyIn}
        </p>
      </div>

      {/* Boutons */}
      <button
        onClick={onAdd}
        className="w-full mt-4 flex items-center justify-center gap-2 bg-fm-deep text-white font-bold rounded-full py-3 hover:bg-fm-leaf"
      >
        <ShoppingCart size={18} /> {s.addToCart}
      </button>
      <button
        onClick={onSave}
        className="w-full mt-2 flex items-center justify-center gap-2 text-sm font-semibold text-fm-deep py-2 hover:text-fm-leaf"
      >
        <Bookmark size={15} /> {s.save}
      </button>

      {/* Message : orange si erreur, vert si tout va bien */}
      {message && (
        <p
          className={`mt-2 text-sm rounded-xl p-3 ${
            message.type === 'error' ? 'bg-fm-orange/20 text-fm-deep' : 'bg-fm-mint text-fm-deep'
          }`}
        >
          {message.text}
        </p>
      )}
    </aside>
  );
}

export default SaladSummary;
