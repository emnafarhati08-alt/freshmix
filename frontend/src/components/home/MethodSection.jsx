// 3. "Le concept en 4 étapes simples" : 4 cartes numérotées 01 à 04.
import { Grip, SlidersHorizontal, ChartLine, Bike } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import SectionKicker from './SectionKicker';

// Pour chaque étape : couleur du carré numéroté, icône et couleur du bas de carte
const STEP_STYLES = [
  { square: 'bg-fm-deep text-white', Icon: Grip, footer: 'text-fm-leaf' },
  { square: 'bg-fm-leaf text-white', Icon: SlidersHorizontal, footer: 'text-fm-leaf' },
  { square: 'bg-fm-orange text-white', Icon: ChartLine, footer: 'text-fm-orange' },
  { square: 'bg-fm-lime text-fm-deep', Icon: Bike, footer: 'text-fm-leaf' },
];

function MethodSection() {
  const { t } = useLanguage();
  const m = t('home').method;

  return (
    <section className="fm-band-bg border-y border-fm-pale/60">
      <div className="max-w-300 mx-auto px-6 py-12">
        {/* Titre */}
        <SectionKicker pill={m.pill}>{m.kicker}</SectionKicker>
        <h2 className="text-4xl font-extrabold text-fm-deep tracking-tight mt-2">{m.title}</h2>

        {/* Les 4 cartes */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-10">
          {m.steps.map((step, i) => {
            const style = STEP_STYLES[i];
            const Icon = style.Icon; // un composant doit commencer par une majuscule
            return (
              <div key={i} className="bg-white rounded-3xl shadow-sm p-7">
                <span className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold ${style.square}`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="text-lg font-bold text-fm-deep mt-5">{step.title}</h3>
                <p className="text-[15px] text-gray-700 leading-relaxed mt-1">{step.text}</p>
                <p className={`flex items-center gap-1.5 text-xs font-semibold mt-4 ${style.footer}`}>
                  <Icon size={14} /> {step.footer}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default MethodSection;
