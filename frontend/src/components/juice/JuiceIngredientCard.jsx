// Carte d'un fruit ou d'un légume du jus : photo, nom, puis  −  [barre]  +  40%
import { Minus, Plus } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

function JuiceIngredientCard({ ingredient, percent, canAdd, onLess, onMore }) {
  const { lang, t } = useLanguage();
  const j = t('juice');
  const selected = percent > 0;

  return (
    <div className={`rounded-2xl p-2.5 ${selected ? 'bg-fm-pale ring-2 ring-fm-leaf' : 'bg-fm-mint'}`}>
      {ingredient.image_url ? (
        <img src={ingredient.image_url} alt="" className="w-full h-24 object-cover rounded-xl" />
      ) : (
        <div className="w-full h-24 rounded-xl" style={{ backgroundColor: ingredient.color_hex }}></div>
      )}

      <h3 className="font-bold text-fm-deep mt-2 leading-tight">
        {lang === 'ar' ? ingredient.name_ar : ingredient.name_fr}
      </h3>
      <p className="text-[11px] text-gray-500">{ingredient.calories} kcal / {ingredient.portion_g} g</p>

      {/* − barre + pourcentage */}
      <div className="flex items-center gap-1.5 mt-2">
        <button
          onClick={onLess}
          disabled={!selected}
          aria-label={j.less}
          className="w-6 h-6 shrink-0 rounded-full bg-white flex items-center justify-center disabled:opacity-40"
        >
          <Minus size={12} />
        </button>
        <div className="flex-1 h-1.5 bg-white rounded-full overflow-hidden">
          {/* la barre prend la couleur de l'ingrédient */}
          <div
            className="h-full rounded-full transition-all"
            style={{ width: `${percent}%`, backgroundColor: ingredient.color_hex || '#5B914C' }}
          ></div>
        </div>
        <button
          onClick={onMore}
          disabled={!canAdd}
          aria-label={j.more}
          className="w-6 h-6 shrink-0 rounded-full bg-white flex items-center justify-center disabled:opacity-40"
        >
          <Plus size={12} />
        </button>
        <span className="w-9 text-end text-sm font-bold text-fm-deep">{percent}%</span>
      </div>
    </div>
  );
}

export default JuiceIngredientCard;
