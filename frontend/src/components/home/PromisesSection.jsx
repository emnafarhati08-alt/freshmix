// 6. Les 4 engagements : Frais, Zéro conservateur, Transparence, Préparation éclair.
import { Sprout, HourglassIcon, ClipboardCheck, Gauge } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

// Icône + couleurs du petit carré, dans l'ordre des cartes
const PROMISE_STYLES = [
  { Icon: Sprout, box: 'bg-fm-pale text-fm-leaf' },
  { Icon: HourglassIcon, box: 'bg-fm-deep text-fm-lemon' },
  { Icon: ClipboardCheck, box: 'bg-fm-peach text-[#8A3D0F]' },
  { Icon: Gauge, box: 'bg-fm-lime text-fm-deep' },
];

function PromisesSection() {
  const { t } = useLanguage();
  const promises = t('home').promises;

  return (
    <section className="max-w-300 mx-auto px-6 py-12">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {promises.map((item, i) => {
          const { Icon, box } = PROMISE_STYLES[i];
          return (
            <div key={i} className="bg-white rounded-3xl shadow-sm p-6">
              <span className={`w-12 h-12 rounded-xl flex items-center justify-center ${box}`}>
                <Icon size={22} />
              </span>
              <h3 className="text-lg font-bold text-fm-deep mt-4">{item.title}</h3>
              <p className="text-[15px] text-gray-700 leading-relaxed mt-2">{item.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default PromisesSection;
