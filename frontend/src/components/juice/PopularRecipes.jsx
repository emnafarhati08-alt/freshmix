// "Idées & Créations populaires de la communauté" : 3 cartes de recettes.
// Le lien "Charger dans le studio" remplit le mix avec la recette.
import { Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { formatPrice } from '../../utils/formatPrice';

function PopularRecipes({ recipes, kcalOf, price, onLoad }) {
  const { lang, t } = useLanguage();
  const j = t('juice');

  return (
    <section className="border-t border-fm-pale mt-10 pt-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-fm-deep">{j.popularTitle}</h2>
          <p className="text-sm text-gray-500 mt-1">{j.popularText}</p>
        </div>
        <Sparkles className="text-fm-leaf shrink-0" />
      </div>

      <div className="grid gap-4 md:grid-cols-3 mt-5">
        {recipes.map((recipe) => (
          <div key={recipe.id} className="bg-white rounded-2xl p-3 flex gap-3 shadow-sm">
            <img src={recipe.image_url} alt="" className="w-20 h-20 rounded-xl object-cover shrink-0" />
            <div className="min-w-0">
              <h3 className="font-bold text-fm-deep">{lang === 'ar' ? recipe.name_ar : recipe.name_fr}</h3>
              <p className="text-xs text-gray-500 line-clamp-2">
                {lang === 'ar' ? recipe.description_ar : recipe.description_fr}
              </p>
              <p className="text-sm font-bold text-fm-leaf mt-1">
                {kcalOf(recipe)} kcal • {formatPrice(price, t('currency'))}
              </p>
              <button onClick={() => onLoad(recipe)} className="text-xs font-semibold text-fm-deep underline mt-1">
                {j.loadRecipe} →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PopularRecipes;
