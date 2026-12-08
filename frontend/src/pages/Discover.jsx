// Page DÉCOUVRIR "Une journée chez le primeur", d'après la maquette Figma (page 8).
// C'est une page de contenu : tous les textes sont dans lang/fr.js et lang/ar.js (clé "discover").
// 1. grand titre + photo   2. la journée heure par heure   3. les 4 secrets
// 4. le mot de la cheffe + le producteur   5. le panier découverte
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, BadgeCheck, Check, CheckCircle2, Clock, Droplet, Handshake, Leaf, PlayCircle, ShoppingBasket, Sprout, Stethoscope, Sun, Wind,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';

// Les 5 étapes de la journée : heure + photo (les textes sont dans la traduction)
const TIMELINE = [
  { time: '05:00', image: '/images/discover/etape-1.jpg' },
  { time: '07:30', image: '/images/discover/etape-2.jpg' },
  { time: '09:00', image: '/images/discover/etape-3.jpg' },
  { time: '11:30', image: '/images/discover/etape-4.jpg' },
  { time: '14:00', image: '/images/discover/etape-5.jpg' },
];

// Icône et couleur de chacun des 4 secrets
const SECRET_STYLES = [
  { icon: <Wind size={20} />, color: 'bg-fm-peach text-fm-orange' },
  { icon: <Sprout size={20} />, color: 'bg-fm-lime text-fm-deep' },
  { icon: <Sun size={20} />, color: 'bg-fm-pale text-fm-deep' },
  { icon: <Handshake size={20} />, color: 'bg-fm-orange/70 text-white' },
];

// Le panier découverte : prix en DT
const DISCOVERY_PRICE = 14.5;
const DISCOVERY_OLD_PRICE = 19;

function Discover() {
  const { t } = useLanguage();
  const d = t('discover');
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function addBasket() {
    addItem({
      key: 'basket-decouverte',
      kind: 'product',
      name: d.basket.title,
      price: DISCOVERY_PRICE,
      image: '/images/discover/panier-decouverte.jpg',
      details: { portionLabel: d.basket.weight },
    });
    setAdded(true);
  }

  return (
    <div>
      {/* ===== 1. Grand titre ===== */}
      <section className="fm-hero-bg">
        <div className="max-w-300 mx-auto px-6 py-14 grid gap-10 lg:grid-cols-[1fr_400px] items-center">
          <div>
            <p className="inline-flex items-center gap-2 bg-white text-xs font-semibold text-fm-deep rounded-full px-3 py-1">
              <span className="w-2 h-2 rounded-full bg-fm-deep"></span> {d.kicker}
            </p>
            <h1 className="text-5xl font-extrabold text-fm-deep tracking-tight leading-tight mt-4">{d.title}</h1>
            <p className="text-gray-700 mt-4 max-w-2xl">{d.text}</p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
              {d.stats.map(([label, value, sub]) => (
                <div key={label} className="bg-white rounded-xl px-3 py-2">
                  <p className="text-[10px] font-bold text-fm-leaf uppercase">{label}</p>
                  <p className="text-xl font-extrabold text-fm-deep">{value}</p>
                  <p className="text-[11px] text-gray-500">{sub}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 mt-6">
              <Link to="/boutique" className="flex items-center gap-2 bg-fm-deep text-white font-bold rounded-full px-6 py-3 hover:bg-fm-leaf">
                {d.ctaHarvest} <ArrowRight size={16} className="rtl:rotate-180" />
              </Link>
              <a href="#journee" className="flex items-center gap-2 bg-white text-fm-deep font-bold rounded-full px-6 py-3 hover:bg-fm-pale">
                <PlayCircle size={18} /> {d.ctaExplore}
              </a>
            </div>
          </div>

          {/* Photo du marché + bandeau "taux de rosée" */}
          <div className="bg-white rounded-3xl p-2 shadow-xl">
            <div className="relative">
              <img src="/images/discover/marche-soliman.jpg" alt="" className="w-full h-72 object-cover rounded-2xl" />
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent rounded-b-2xl p-3 pt-10">
                <span className="bg-fm-leaf text-white text-[10px] font-bold rounded-full px-2 py-0.5">{d.liveBadge}</span>
                <p className="text-white font-bold mt-1">{d.liveText}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-fm-mint rounded-2xl p-3 mt-2">
              <span className="w-9 h-9 rounded-full bg-fm-lime text-fm-deep flex items-center justify-center"><Droplet size={16} /></span>
              <p className="flex-1 text-xs">
                <strong className="block text-fm-deep">{d.dewTitle}</strong>
                <span className="text-gray-500">{d.dewText}</span>
              </p>
              <p className="text-lg font-extrabold text-fm-deep">94%</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 2. La journée pas à pas ===== */}
      <section id="journee" className="max-w-300 mx-auto px-6 py-14 scroll-mt-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-fm-leaf">
              <Clock size={14} /> {d.timelineKicker}
            </p>
            <h2 className="text-4xl font-extrabold text-fm-deep tracking-tight max-w-xl mt-1">{d.timelineTitle}</h2>
          </div>
          <p className="text-sm text-gray-600 max-w-sm">{d.timelineText}</p>
        </div>

        <div className="flex flex-col gap-5 mt-8">
          {TIMELINE.map((step, index) => {
            const s = d.steps[index];
            return (
              <article key={step.time} className="bg-white rounded-3xl p-5 shadow-sm grid gap-5 md:grid-cols-[180px_1fr_280px] items-center">
                <div>
                  <div className="flex gap-1">
                    {s.tags.map((tag, i) => (
                      <span key={tag} className={`text-[10px] font-semibold rounded-full px-2 py-0.5 ${i === 0 ? 'bg-fm-peach text-fm-deep' : 'bg-fm-lime text-fm-deep'}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-4xl font-extrabold text-fm-deep mt-1">{step.time}</p>
                  <p className="text-xs text-gray-500">{s.place}</p>
                </div>
                <div className="md:border-s md:border-fm-band md:ps-5">
                  <h3 className="text-lg font-bold text-fm-deep">{s.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{s.text}</p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {s.chips.map((chip) => (
                      <span key={chip} className="bg-fm-mint text-fm-deep text-[11px] font-medium rounded-full px-2 py-0.5">{chip}</span>
                    ))}
                  </div>
                </div>
                <img src={step.image} alt="" className="w-full h-40 object-cover rounded-2xl" />
              </article>
            );
          })}
        </div>
      </section>

      {/* ===== 3. Les 4 secrets ===== */}
      <section className="fm-band-bg border-y border-fm-pale/60">
        <div className="max-w-300 mx-auto px-6 py-14">
          <p className="text-center text-xs font-semibold tracking-wide text-fm-leaf">{d.secretsKicker}</p>
          <h2 className="text-center text-4xl font-extrabold text-fm-deep tracking-tight mt-1">{d.secretsTitle}</h2>
          <p className="text-center text-sm text-gray-600 max-w-xl mx-auto mt-2">{d.secretsText}</p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-8">
            {d.secrets.map((secret, index) => (
              <div key={secret.title} className="bg-white rounded-3xl p-5 shadow-sm flex flex-col">
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center ${SECRET_STYLES[index].color}`}>
                  {SECRET_STYLES[index].icon}
                </span>
                <p className="text-[10px] font-bold text-fm-leaf uppercase mt-4">{secret.rule}</p>
                <h3 className="text-lg font-bold text-fm-deep">{secret.title}</h3>
                <p className="text-sm text-gray-600 mt-2 flex-1">{secret.text}</p>
                <p className="flex items-center justify-between border-t border-fm-band text-[11px] font-semibold text-fm-leaf pt-3 mt-4">
                  {secret.footer} <Check size={14} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 4. La cheffe + le producteur ===== */}
      <section className="max-w-300 mx-auto px-6 py-14 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <div className="flex items-start gap-4">
            <img src="/images/cheffe.png" alt="" className="w-16 h-16 rounded-full object-cover bg-fm-mint shrink-0" />
            <div>
              <span className="inline-flex items-center gap-1 bg-fm-deep text-white text-[11px] rounded-full px-2.5 py-0.5">
                <Stethoscope size={12} /> {d.chef.badge}
              </span>
              <h2 className="text-2xl font-extrabold text-fm-deep mt-1">{d.chef.title}</h2>
            </div>
          </div>
          <p className="text-sm text-gray-700 mt-4">{d.chef.text}</p>
          <div className="grid grid-cols-3 gap-3 border-t border-fm-band pt-4 mt-4">
            {d.chef.stats.map(([value, label]) => (
              <div key={label}>
                <p className="text-xl font-extrabold text-fm-deep">{value}</p>
                <p className="text-[11px] text-gray-500">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-linear-to-br from-fm-deep to-[#123524] text-white rounded-3xl p-6 flex flex-col">
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span className="bg-white/10 rounded-full px-2.5 py-0.5 uppercase">{d.farmer.badge}</span>
            <span className="flex items-center gap-1"><BadgeCheck size={13} /> {d.farmer.certified}</span>
          </div>
          <h2 className="text-2xl font-bold mt-4">{d.farmer.name}</h2>
          <p className="text-sm text-white/70 mt-2 flex-1">« {d.farmer.quote} »</p>
          <div className="flex justify-between gap-3 border-t border-white/15 pt-3 mt-4 text-xs">
            <p><span className="block text-white/60">{d.farmer.cropLabel}</span><strong>{d.farmer.crop}</strong></p>
            <p className="text-end"><span className="block text-white/60">{d.farmer.loyaltyLabel}</span><strong>{d.farmer.loyalty}</strong></p>
          </div>
        </div>
      </section>

      {/* ===== 5. Le panier découverte ===== */}
      <section className="fm-band-bg">
        <div className="max-w-300 mx-auto px-6 py-14">
          <div className="bg-white rounded-3xl p-6 shadow-lg grid gap-6 md:grid-cols-[320px_1fr] items-center">
            <div className="relative">
              <img src="/images/discover/panier-decouverte.jpg" alt="" className="w-full h-72 object-cover rounded-2xl" />
              <span className="absolute top-3 start-3 flex items-center gap-1 bg-fm-deep text-white text-[11px] font-semibold rounded-full px-2.5 py-1">
                <Leaf size={12} /> {d.basket.badge}
              </span>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wide text-fm-leaf">{d.basket.kicker}</p>
              <h2 className="text-4xl font-extrabold text-fm-deep tracking-tight mt-1">{d.basket.title}</h2>
              <p className="text-sm text-gray-600 mt-2">{d.basket.text}</p>
              <ul className="grid sm:grid-cols-2 gap-2 bg-fm-mint rounded-2xl p-4 mt-4 text-sm text-fm-deep">
                {d.basket.points.map((point) => (
                  <li key={point} className="flex items-center gap-2"><CheckCircle2 size={15} className="text-fm-leaf shrink-0" /> {point}</li>
                ))}
              </ul>
              <div className="flex flex-wrap items-end justify-between gap-4 mt-5">
                <div>
                  <p className="text-[11px] text-gray-500 uppercase">{d.basket.priceLabel}</p>
                  <p className="text-4xl font-extrabold text-fm-deep">
                    {formatPrice(DISCOVERY_PRICE, t('currency'))}{' '}
                    <span className="text-sm font-normal text-gray-400 line-through">{formatPrice(DISCOVERY_OLD_PRICE, t('currency'))}</span>
                  </p>
                </div>
                {added ? (
                  <Link to="/panier" className="flex items-center gap-2 bg-fm-leaf text-white font-bold rounded-full px-6 py-3">
                    <Check size={16} /> {d.basket.seeCart}
                  </Link>
                ) : (
                  <button onClick={addBasket} className="flex items-center gap-2 bg-fm-deep text-white font-bold rounded-full px-6 py-3 shadow-md hover:bg-fm-leaf">
                    <ShoppingBasket size={16} /> {d.basket.cta}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Discover;
