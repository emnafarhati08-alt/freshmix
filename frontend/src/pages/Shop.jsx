// Page BOUTIQUE (Le Marché Primeur), d'après la maquette Figma (page 7).
// 1. bandeau "Arrivage"   2. grand titre + recherche   3. produits avec filtres
// 4. paniers de la semaine   5. conseil de la cheffe + producteurs partenaires
import { useEffect, useState } from 'react';
import {
  CheckCircle2, Clock, HandHeart, Leaf, Lightbulb, MapPin, Recycle, Search, ShoppingCart, Sprout, Sunrise, Tag, Truck,
} from 'lucide-react';
import { getCategories, getProducers, getProducts } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { BASKETS } from '../data/shopSettings';
import ProductCard from '../components/shop/ProductCard';
import BasketCard from '../components/shop/BasketCard';

function Shop() {
  const { lang, t } = useLanguage();
  const sh = t('shop');

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [producers, setProducers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filtres
  const [search, setSearch] = useState('');       // texte tapé dans la recherche
  const [unitFilter, setUnitFilter] = useState(null); // 'kg', 'piece' ou null (tout)
  const [category, setCategory] = useState(null); // id de catégorie ou null (tout voir)

  // Au premier affichage : les 3 listes en même temps
  useEffect(() => {
    Promise.all([getProducts(), getCategories(), getProducers()])
      .then(([p, c, pr]) => {
        setProducts(p);
        setCategories(c);
        setProducers(pr);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // On garde seulement les catégories qui ont au moins un produit
  const usedCategories = categories.filter((c) => products.some((p) => p.category_id === c.id));

  // Produits affichés après les filtres
  const visible = products.filter((p) => {
    const name = (p.name_fr + ' ' + p.name_ar).toLowerCase();
    if (search && !name.includes(search.toLowerCase())) return false;
    if (unitFilter === 'kg' && p.unit !== 'kg') return false;
    if (unitFilter === 'piece' && p.unit === 'kg') return false; // pièce ou botte
    if (category && p.category_id !== category) return false;
    return true;
  });

  // Fait défiler la page jusqu'à un bloc (ex. la liste des produits)
  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  // Les 3 petites cartes sous le titre
  const stats = [
    { icon: <Sunrise size={18} />, value: '06:00', label: sh.stats[0] },
    { icon: <Sprout size={18} />, value: sh.stats[1], label: sh.stats[2] },
    { icon: <HandHeart size={18} />, value: sh.stats[3], label: sh.stats[4] },
  ];

  return (
    <div>
      {/* ===== 1. Bandeau vert "Arrivage" ===== */}
      <div className="bg-fm-deep text-white text-sm">
        <div className="max-w-300 mx-auto px-6 py-2 flex flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-fm-orange"></span>
            <strong className="text-fm-lemon">{sh.arrival}</strong> {sh.arrivalText}
          </p>
          <p className="flex gap-2 text-xs">
            <span className="flex items-center gap-1 bg-white/10 rounded-full px-2 py-0.5"><Truck size={12} /> {sh.express}</span>
            <span className="flex items-center gap-1 bg-white/10 rounded-full px-2 py-0.5"><Leaf size={12} /> {sh.terroir}</span>
          </p>
        </div>
      </div>

      {/* ===== 2. Grand titre + recherche + photo ===== */}
      <section className="fm-hero-bg">
        <div className="max-w-300 mx-auto px-6 py-10 grid gap-8 lg:grid-cols-[1fr_440px] items-center">
          <div>
            <h1 className="text-5xl font-extrabold text-fm-deep tracking-tight leading-tight">
              {sh.title1} <span className="text-fm-orange/70">{sh.title2}</span>
            </h1>
            <p className="text-lg text-gray-700 mt-3">{sh.text}</p>

            <div className="flex flex-wrap gap-3 mt-6">
              {stats.map((s) => (
                <div key={s.label} className="bg-white rounded-2xl shadow-sm px-4 py-3 min-w-36">
                  <span className="text-fm-orange">{s.icon}</span>
                  <p className="text-lg font-bold text-fm-deep mt-1">{s.value}</p>
                  <p className="text-xs text-gray-500">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Recherche + filtre kilo/pièce + bouton */}
            <div className="flex flex-wrap items-center gap-2 bg-white rounded-2xl shadow-md p-2 mt-6">
              <label className="flex-1 min-w-48 flex items-center gap-2 px-2">
                <Search size={16} className="text-gray-500" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={sh.searchPlaceholder}
                  className="w-full text-sm outline-none bg-transparent"
                />
              </label>
              {['kg', 'piece'].map((u) => (
                <button
                  key={u}
                  onClick={() => setUnitFilter(unitFilter === u ? null : u)}
                  className={`text-xs font-semibold rounded-lg px-3 py-2 ${unitFilter === u ? 'bg-fm-deep text-white' : 'bg-fm-sand text-fm-deep'}`}
                >
                  {sh.unitFilters[u]}
                </button>
              ))}
              <button
                onClick={() => scrollTo('marche')}
                className="flex items-center gap-1.5 bg-fm-orange text-white text-sm font-semibold rounded-xl px-4 py-2 hover:brightness-95"
              >
                <ShoppingCart size={15} /> {sh.orderButton}
              </button>
            </div>
          </div>

          <img src="/images/shop/hero-marche.jpg" alt="" className="w-full h-96 object-cover rounded-3xl shadow-lg" />
        </div>
      </section>

      <div className="max-w-300 mx-auto px-6">
        {/* ===== 3. Le Marché Primeur ===== */}
        <section id="marche" className="pt-10 scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-wide text-fm-leaf">{sh.kicker}</p>
              <h2 className="text-3xl font-extrabold text-fm-deep">{sh.marketTitle}</h2>
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="flex items-center gap-1 bg-white rounded-full px-3 py-1.5"><Leaf size={13} /> {sh.tags[0]}</span>
              <span className="flex items-center gap-1 bg-white rounded-full px-3 py-1.5"><Clock size={13} /> {sh.tags[1]}</span>
              <button onClick={() => scrollTo('paniers')} className="flex items-center gap-1 bg-fm-peach text-fm-deep font-semibold rounded-full px-3 py-1.5">
                <Tag size={13} /> {sh.tags[2]}
              </button>
            </div>
          </div>

          {/* Filtres par catégorie */}
          <div className="flex gap-2 overflow-x-auto mt-4 pb-1">
            <button
              onClick={() => setCategory(null)}
              className={`shrink-0 text-sm font-semibold rounded-full px-4 py-2 ${category === null ? 'bg-fm-deep text-white' : 'bg-white text-fm-deep'}`}
            >
              {sh.all}
            </button>
            {usedCategories.map((c) => (
              <button
                key={c.id}
                onClick={() => setCategory(c.id)}
                className={`shrink-0 text-sm rounded-full px-4 py-2 ${category === c.id ? 'bg-fm-deep text-white font-semibold' : 'bg-white text-fm-deep'}`}
              >
                {lang === 'ar' ? c.name_ar : c.name_fr}
              </button>
            ))}
            <button onClick={() => scrollTo('paniers')} className="shrink-0 text-sm rounded-full px-4 py-2 bg-white text-fm-deep">
              📦 {sh.basketsChip}
            </button>
          </div>

          {/* Grille des produits */}
          {loading && <p className="mt-6">{sh.loading}</p>}
          {error && (
            <p className="mt-6 bg-fm-orange/20 border border-fm-orange rounded-lg p-4">❌ {error} — {t('errorHelp')}</p>
          )}
          {!loading && !error && (
            visible.length === 0 ? (
              <p className="mt-6 text-gray-500">{sh.noResult}</p>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-6">
                {visible.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )
          )}
        </section>

        {/* ===== 4. Paniers de la semaine ===== */}
        <section id="paniers" className="pt-14 scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-wide text-fm-leaf">{sh.basketsKicker}</p>
              <h2 className="text-3xl font-extrabold text-fm-deep">{sh.basketsTitle}</h2>
              <p className="text-gray-600 mt-1">{sh.basketsText}</p>
            </div>
            <span className="flex items-center gap-1.5 bg-white text-xs font-semibold text-fm-deep rounded-full px-3 py-1.5">
              <Recycle size={14} className="text-fm-leaf" /> {sh.crate}
            </span>
          </div>
          <div className="grid gap-4 lg:grid-cols-2 mt-5">
            {BASKETS.map((basket) => (
              <BasketCard key={basket.id} basket={basket} />
            ))}
          </div>
        </section>

        {/* ===== 5. Conseil + producteurs ===== */}
        <section className="grid gap-5 lg:grid-cols-[380px_1fr] py-14">
          <div className="bg-fm-mint rounded-3xl p-5 flex flex-col">
            <div className="flex items-center gap-3">
              <img src="/images/cheffe.png" alt="" className="w-14 h-14 rounded-full object-cover bg-white border-2 border-white" />
              <div>
                <p className="font-bold text-fm-deep">{sh.chefName}</p>
                <p className="text-xs text-fm-leaf">{sh.chefRole}</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-4 mt-4 flex-1">
              <p className="flex items-center gap-2 font-bold text-fm-deep">
                <Lightbulb size={18} className="text-fm-orange" /> {sh.tipTitle}
              </p>
              <ul className="text-xs text-gray-700 mt-2 space-y-2">
                {sh.tips.map(([title, text]) => (
                  <li key={title}>• <strong>{title} :</strong> {text}</li>
                ))}
              </ul>
            </div>
            <p className="flex items-center gap-1 text-xs text-gray-600 mt-4">
              <CheckCircle2 size={13} /> {sh.tipFooter}
            </p>
          </div>

          <div className="bg-white rounded-3xl p-5 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-xs font-semibold tracking-wide text-fm-leaf">{sh.mapKicker}</p>
                <h2 className="text-xl font-bold text-fm-deep">{sh.mapTitle}</h2>
              </div>
              <span className="bg-fm-mint text-fm-deep text-xs font-semibold rounded-full px-3 py-1">
                {producers.length} {sh.partners}
              </span>
            </div>

            {/* Un carré par producteur (table "producers") */}
            <div className="grid gap-2 grid-cols-2 md:grid-cols-4 mt-4">
              {producers.map((p) => (
                <div key={p.id} className="bg-fm-mint rounded-2xl p-3">
                  <p className="text-[11px] font-semibold text-fm-leaf">{p.region}</p>
                  <p className="text-sm font-bold text-fm-deep mt-1">{p.name}</p>
                  <p className="text-[11px] text-gray-500">
                    {products.filter((pr) => pr.producer_name === p.name).length} {sh.productsCount}
                  </p>
                </div>
              ))}
            </div>

            <div className="relative mt-4">
              <img src="/images/shop/carte.jpg" alt="" className="w-full h-36 object-cover rounded-2xl" />
              <span className="absolute bottom-3 start-3 flex items-center gap-1 text-xs font-semibold text-white bg-fm-deep/85 rounded-full px-3 py-1">
                <MapPin size={14} /> {sh.radius}
              </span>
              <span className="absolute bottom-3 end-3 bg-white text-xs font-semibold text-fm-deep rounded-full px-3 py-1">
                {sh.carbon}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-2">{sh.traceText}</p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Shop;
