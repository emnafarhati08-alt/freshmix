// 7. Bandeau vert foncé "Offre découverte" avec le bouton jaune.
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

function OfferSection() {
  const { t } = useLanguage();
  const o = t('home').offer;

  return (
    <section className="max-w-300 mx-auto px-6 pb-10">
      {/* Dégradé : vert profond, un peu plus clair en haut à droite */}
      <div className="bg-linear-to-bl from-[#3A6B45] via-fm-deep to-fm-deep rounded-[2rem] shadow-xl px-8 md:px-14 py-14 flex flex-wrap items-center justify-between gap-8">
        <div className="max-w-[560px]">
          <p className="text-sm font-semibold tracking-wide text-fm-lemon">{o.kicker}</p>
          <h2 className="text-4xl font-extrabold text-white tracking-tight leading-tight mt-2">{o.title}</h2>
          <p className="text-white/90 leading-relaxed mt-3">{o.text}</p>
        </div>
        <Link
          to="/salade"
          className="bg-fm-lemon text-fm-deep font-bold rounded-full px-8 py-4 shadow-lg hover:brightness-95"
        >
          {o.cta}
        </Link>
      </div>
    </section>
  );
}

export default OfferSection;
