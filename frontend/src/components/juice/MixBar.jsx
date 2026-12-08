// "Équilibre du mix total" : une barre découpée en morceaux de couleur
// (un morceau par ingrédient, aussi large que son pourcentage) + la légende.
import { useLanguage } from '../../context/LanguageContext';

function MixBar({ mix, totalPercent }) {
  const { lang, t } = useLanguage();
  const j = t('juice');

  return (
    <section className="bg-fm-mint rounded-3xl p-5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-bold text-fm-deep">{j.mixTitle}</h2>
        <span
          className={`text-xs font-bold rounded-full px-3 py-1 ${
            totalPercent === 100 ? 'bg-fm-deep text-white' : 'bg-white text-fm-deep'
          }`}
        >
          {totalPercent === 100 ? j.complete : `${totalPercent}% / 100%`}
        </span>
      </div>

      <div className="flex h-3 bg-white rounded-full overflow-hidden mt-3">
        {mix.map(({ ingredient, percent }) => (
          <div key={ingredient.id} style={{ width: `${percent}%`, backgroundColor: ingredient.color_hex }}></div>
        ))}
      </div>

      {mix.length === 0 ? (
        <p className="text-xs text-gray-500 mt-2">{j.emptyMix}</p>
      ) : (
        <ul className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs text-gray-700">
          {mix.map(({ ingredient, percent }) => (
            <li key={ingredient.id} className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: ingredient.color_hex }}></span>
              {lang === 'ar' ? ingredient.name_ar : ingredient.name_fr} ({percent}%)
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default MixBar;
