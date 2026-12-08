// 5. "Contrôlez vos apports en temps réel" : un mini-simulateur.
// Clique sur un ingrédient pour l'ajouter ou l'enlever :
// les calories, les protéines et le prix se recalculent tout seuls.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CircleCheck, Plus } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { formatPrice } from '../../utils/formatPrice';
import SectionKicker from './SectionKicker';

// Valeurs de chaque ingrédient (les noms sont dans fr.js / ar.js, même ordre)
const INGREDIENTS = [
  { kcal: 140, protein: 4, price: 2.5 }, // Base Quinoa Bio
  { kcal: 160, protein: 2, price: 3.3 }, // Avocat Hass
  { kcal: 180, protein: 25, price: 4.2 }, // Poulet Grillé
  { kcal: 45, protein: 2, price: 0.9 }, // Graines de Chia
];

// Un cercle de progression (comme dans la maquette).
// percent : de 0 à 100. color : couleur du trait.
function Ring({ percent, color, value, label }) {
  const radius = 42;
  const circumference = 2 * Math.PI * radius; // longueur du cercle
  const filled = (Math.min(percent, 100) / 100) * circumference;

  return (
    <div className="relative w-24 h-24">
      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
        <circle cx="50" cy="50" r={radius} fill="none" stroke="#DCEBD7" strokeWidth="8" />
        <circle
          cx="50" cy="50" r={radius} fill="none" stroke={color} strokeWidth="8" strokeLinecap="round"
          strokeDasharray={`${filled} ${circumference}`}
          className="transition-all duration-500"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-extrabold text-fm-deep leading-none">{value}</span>
        <span className="text-[10px] font-semibold text-gray-600">{label}</span>
      </div>
    </div>
  );
}

function LiveSection() {
  const { t } = useLanguage();
  const l = t('home').live;

  // Ingrédients cochés (true/false), au départ : quinoa + avocat, comme la maquette
  const [selected, setSelected] = useState([true, true, false, false]);

  // Ajoute ou enlève l'ingrédient numéro i
  function toggle(i) {
    const copy = [...selected];
    copy[i] = !copy[i];
    setSelected(copy);
  }

  // Totaux : on additionne seulement les ingrédients cochés
  let kcal = 0, protein = 0, price = 0;
  INGREDIENTS.forEach((ing, i) => {
    if (selected[i]) {
      kcal += ing.kcal;
      protein += ing.protein;
      price += ing.price;
    }
  });

  return (
    <section className="max-w-300 mx-auto px-6 py-8">
      <div className="bg-linear-to-br from-fm-mint to-[#DCEBD7] rounded-[2rem] border border-fm-pale shadow-sm p-8 md:p-12 grid gap-8 lg:grid-cols-[1fr_440px] items-center">
        {/* Partie gauche : texte + boutons d'ingrédients */}
        <div>
          <SectionKicker pill={l.pill}>{l.kicker}</SectionKicker>
          <h2 className="text-4xl font-extrabold text-fm-deep tracking-tight mt-4">{l.title}</h2>
          <p className="text-gray-700 leading-relaxed mt-4">{l.text}</p>

          <div className="bg-white rounded-3xl shadow-sm p-6 mt-8">
            <p className="font-semibold text-fm-deep mb-4">{l.simulate}</p>
            <div className="flex flex-wrap gap-3">
              {INGREDIENTS.map((ing, i) => (
                <button
                  key={i}
                  onClick={() => toggle(i)}
                  className={`flex items-center gap-2 text-sm font-medium rounded-lg px-3 py-2 ${selected[i] ? 'bg-fm-deep text-white' : 'bg-fm-sand text-gray-800 hover:bg-fm-pale'}`}
                >
                  {selected[i] ? <CircleCheck size={16} /> : <Plus size={16} />}
                  {l.ingredients[i]} (+{ing.kcal} kcal)
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Partie droite : la carte "Votre Bol Estimé" */}
        <div className="bg-white rounded-3xl shadow-lg p-8">
          <div className="flex items-center justify-between border-b border-fm-pale pb-3">
            <h3 className="text-lg font-bold text-fm-deep">{l.bowl}</h3>
            <span className="bg-fm-pale text-fm-deep text-xs font-semibold rounded-full px-3 py-1">{l.liveMode}</span>
          </div>

          <div className="flex justify-around mt-6">
            <div className="flex flex-col items-center gap-2">
              <Ring percent={(kcal / 600) * 100} color="#5B914C" value={kcal} label={l.kcal} />
              <span className="text-sm font-medium">{l.energy}</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Ring percent={(protein / 40) * 100} color="#EB8F3F" value={`${protein}g`} label={l.proteins} />
              <span className="text-sm font-medium">{l.pureProteins}</span>
            </div>
          </div>

          <div className="bg-fm-band rounded-2xl p-4 mt-8 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs text-gray-600">{l.estimatedPrice}</p>
              <p className="text-3xl font-extrabold text-fm-deep">{formatPrice(price, t('currency'))}</p>
            </div>
            <Link to="/salade" className="bg-fm-deep text-white text-sm font-semibold rounded-full px-5 py-3 hover:bg-fm-leaf">
              {l.openMixer}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LiveSection;
