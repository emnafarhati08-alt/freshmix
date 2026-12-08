// 2. "Deux ateliers, mille possibilités" : la carte Salades et la carte Jus.
import { Link } from 'react-router-dom';
import { Star, Truck, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { formatPrice } from '../../utils/formatPrice';
import SectionKicker from './SectionKicker';

// Une carte d'atelier. "theme" vaut "salad" (vert) ou "juice" (orange).
function WorkshopCard({ theme, data, to, image, price, InfoIcon }) {
  const { t } = useLanguage();
  const fromPrice = t('home').workshops.fromPrice;
  const isSalad = theme === 'salad';

  return (
    <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm p-8 flex flex-col">
      {/* Étiquette + info à droite */}
      <div className="flex items-center justify-between">
        <span className={`text-xs font-semibold rounded-full px-3 py-1.5 ${isSalad ? 'bg-fm-pale text-fm-deep' : 'bg-fm-peach text-[#8A3D0F]'}`}>
          {data.chip}
        </span>
        <span className="flex items-center gap-1 text-sm font-semibold text-fm-leaf">
          <InfoIcon size={16} /> {data.info}
        </span>
      </div>

      <h3 className="text-3xl font-bold text-fm-deep mt-5">{data.title}</h3>
      <p className="text-[15px] text-gray-700 leading-relaxed mt-2">{data.text}</p>

      {/* Petites étiquettes beige */}
      <div className="flex flex-wrap gap-2 mt-5">
        {data.tags.map((tag) => (
          <span key={tag} className="bg-fm-sand text-gray-800 text-xs font-medium rounded-md px-3 py-1.5">
            {tag}
          </span>
        ))}
      </div>

      {/* Photo avec le prix posé dessus */}
      <div className="relative mt-auto pt-10">
        <img src={image} alt={data.title} className="w-full h-56 object-cover rounded-2xl" />
        <span className="absolute bottom-3 start-3 bg-white text-fm-deep text-xs font-bold rounded-full px-3 py-1.5">
          {fromPrice} {formatPrice(price, t('currency'))}
        </span>
      </div>

      {/* Bouton pleine largeur */}
      <Link
        to={to}
        className={`mt-4 flex items-center justify-center gap-2 text-white font-semibold rounded-xl py-4 shadow-md ${isSalad ? 'bg-fm-deep hover:bg-fm-leaf' : 'bg-fm-orange hover:opacity-90'}`}
      >
        {data.cta} <ArrowRight size={18} className="rtl:rotate-180" />
      </Link>
    </div>
  );
}

function WorkshopsSection() {
  const { t } = useLanguage();
  const w = t('home').workshops;

  return (
    <section className="max-w-300 mx-auto px-6 py-12">
      <SectionKicker dot>{w.kicker}</SectionKicker>
      <h2 className="text-4xl font-extrabold text-fm-deep tracking-tight mt-1">{w.title}</h2>
      <p className="text-gray-700 mt-2 max-w-[580px]">{w.text}</p>

      <div className="grid gap-6 md:grid-cols-2 mt-8">
        <WorkshopCard theme="salad" data={w.salad} to="/salade" image="/images/atelier-salade.jpg" price={12.5} InfoIcon={Star} />
        <WorkshopCard theme="juice" data={w.juice} to="/jus" image="/images/atelier-jus.jpg" price={6.5} InfoIcon={Truck} />
      </div>
    </section>
  );
}

export default WorkshopsSection;
