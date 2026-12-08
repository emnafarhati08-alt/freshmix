// 4. "Recettes phares à personnaliser" : 4 recettes + filtre Tous / Salades / Jus.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { formatPrice } from '../../utils/formatPrice';
import SectionKicker from './SectionKicker';

// Les chiffres de chaque recette (les textes sont dans fr.js / ar.js, même ordre)
const RECIPES = [
  { type: 'salad', image: '/images/green-detox.jpg', kcal: 520, price: 14.8 },
  { type: 'salad', image: '/images/mediterranean-glow.jpg', kcal: 480, price: 13.9 },
  { type: 'juice', image: '/images/citrus-energy.jpg', kcal: 160, price: 6.8 },
  { type: 'juice', image: '/images/pure-green.jpg', kcal: 130, price: 7.2 },
];

function RecipesSection() {
  const { t } = useLanguage();
  const r = t('home').recipes;
  const [filter, setFilter] = useState('all'); // 'all', 'salad' ou 'juice'

  return (
    <section className="max-w-300 mx-auto px-6 py-14">
      {/* Titre à gauche, filtre à droite */}
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <SectionKicker>{r.kicker}</SectionKicker>
          <h2 className="text-4xl font-extrabold text-fm-deep tracking-tight mt-1">{r.title}</h2>
        </div>

        <div className="flex bg-white rounded-full p-1 shadow-sm">
          {['all', 'salad', 'juice'].map((key) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`px-4 py-2 rounded-full text-sm font-semibold ${filter === key ? 'bg-fm-deep text-white' : 'text-fm-deep hover:bg-fm-cream'}`}
            >
              {r.filters[key]}
            </button>
          ))}
        </div>
      </div>

      {/* Les cartes de recettes */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-8">
        {RECIPES.map((recipe, i) => {
          // On cache les recettes qui ne correspondent pas au filtre
          if (filter !== 'all' && filter !== recipe.type) return null;

          const text = r.items[i];
          const isSalad = recipe.type === 'salad';

          return (
            <div key={i} className="bg-white rounded-3xl shadow-sm overflow-hidden flex flex-col">
              {/* Photo + étiquette du type + calories */}
              <div className="relative">
                <img src={recipe.image} alt={text.name} className="w-full h-48 object-cover" />
                <span className={`absolute top-3 start-3 text-xs font-semibold rounded-full px-3 py-1 ${isSalad ? 'bg-fm-pale text-fm-deep' : 'bg-fm-peach text-[#8A3D0F]'}`}>
                  {r.types[recipe.type]}
                </span>
                <span className={`absolute top-3 end-3 bg-white text-xs font-bold rounded-md px-2 py-1 ${isSalad ? 'text-fm-leaf' : 'text-fm-orange'}`}>
                  {recipe.kcal} kcal
                </span>
              </div>

              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-fm-deep" dir="ltr">{text.name}</h3>
                {/* line-clamp-2 : 2 lignes maximum, puis "…" */}
                <p className="text-xs text-gray-700 mt-1 line-clamp-2">{text.text}</p>

                <div className="flex flex-wrap gap-2 mt-3">
                  <span className="bg-fm-mint text-fm-leaf text-[11px] font-medium rounded-md px-2 py-1">{text.tags[0]}</span>
                  <span className="bg-fm-sand text-gray-800 text-[11px] font-medium rounded-md px-2 py-1">{text.tags[1]}</span>
                </div>

                {/* Prix + bouton Personnaliser, toujours en bas de la carte */}
                <div className="flex items-center justify-between gap-2 mt-auto pt-6">
                  <span className="text-xl font-extrabold text-fm-deep">{formatPrice(recipe.price, t('currency'))}</span>
                  <Link
                    to={isSalad ? '/salade' : '/jus'}
                    className={`flex items-center gap-1.5 text-white text-xs font-semibold rounded-lg px-3 py-2 ${isSalad ? 'bg-fm-deep hover:bg-fm-leaf' : 'bg-fm-orange hover:opacity-90'}`}
                  >
                    <SlidersHorizontal size={14} /> {r.customize}
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default RecipesSection;
