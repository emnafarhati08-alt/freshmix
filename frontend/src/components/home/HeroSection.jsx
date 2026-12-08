// 1. Bandeau principal : texte à gauche, la cheffe à droite.
import { Link } from 'react-router-dom';
import { Salad, CupSoda, Sprout, Zap, AlarmClock } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

// Une icône pour chacun des 3 petits avantages sous les boutons
const FEATURE_ICONS = [Sprout, Zap, AlarmClock];

function HeroSection() {
  const { t } = useLanguage();
  const hero = t('home').hero;

  return (
    // Dégradé crème -> ivoire -> menthe (voir .fm-hero-bg dans index.css)
    <section className="fm-hero-bg border-b border-fm-pale/60 overflow-hidden">
      <div className="max-w-300 mx-auto px-6 grid lg:grid-cols-[1fr_440px] items-center gap-8">
        {/* Partie texte */}
        <div className="py-16">
          <p className="text-sm font-semibold tracking-wide text-fm-leaf">{hero.kicker}</p>
          <h1 className="text-5xl md:text-6xl font-extrabold text-fm-deep tracking-tight mt-2">
            {hero.title}
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mt-5 max-w-[670px]">{hero.text}</p>

          {/* Les 2 boutons */}
          <div className="flex flex-wrap gap-4 mt-8">
            <Link
              to="/salade"
              className="inline-flex items-center gap-2 bg-fm-deep text-white font-semibold rounded-full px-8 py-4 shadow-lg hover:bg-fm-leaf"
            >
              {hero.ctaSalad} <Salad size={18} />
            </Link>
            <Link
              to="/jus"
              className="inline-flex items-center gap-2 bg-white text-fm-deep font-semibold rounded-full px-8 py-4 shadow-sm hover:bg-fm-mint"
            >
              {hero.ctaJuice} <CupSoda size={18} className="text-fm-orange" />
            </Link>
          </div>

          {/* Les 3 petits avantages */}
          <ul className="flex flex-wrap gap-6 mt-8 text-sm font-medium text-gray-800">
            {hero.features.map((label, i) => {
              const Icon = FEATURE_ICONS[i];
              return (
                <li key={label} className="flex items-center gap-1.5">
                  <Icon size={16} className="text-fm-leaf" /> {label}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Vidéo de la cheffe en boucle (l'image sert d'affiche pendant le chargement) */}
        {/* Sans cadre : la vidéo se fond dans le fond blanc ; le zoom (scale) rogne les bords pour cacher le filigrane */}
        <div className="hidden lg:block self-end relative w-full aspect-square max-h-[440px]">
          {/* Halo blanc derrière la vidéo : fait le lien entre le fond blanc de la vidéo et le dégradé */}
          <div
            aria-hidden="true"
            className="absolute -inset-28 pointer-events-none"
            style={{ background: 'radial-gradient(circle, #FFFFFF 42%, rgba(255,255,255,0) 70%)' }}
          />
        <div
          className="relative w-full h-full overflow-hidden"
          // Fondu doux sur les bords pour effacer toute limite visible du carré vidéo
          style={{
            maskImage: 'radial-gradient(ellipse at center, black 55%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 55%, transparent 75%)',
          }}
        >
          <video
            src="/videos/hero.mp4"
            poster="/images/cheffe.png"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            className="w-full h-full object-cover scale-[1.18]"
          />
        </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
