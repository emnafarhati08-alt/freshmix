// Page PANIER & VALIDATION, d'après la maquette Figma (page 6).
// - à gauche : les articles du panier + "Un petit plus gourmand ?"
// - à droite : mode de réception, bilan nutritionnel, total, bouton "Valider la commande"
// Étapes en haut : 1. Création ✓ — 2. Récapitulatif — 3. Dégustation (après validation)
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, Bike, Check, CheckCircle2, CreditCard, Headset, MapPin, ShieldCheck, ShoppingBag, Store, TrendingUp,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';
import { DELIVERY_MODES, PICKUP_SLOTS } from '../data/cartSettings';
import CartItem from '../components/cart/CartItem';
import CartExtras from '../components/cart/CartExtras';

function Cart() {
  const { lang, t } = useLanguage();
  const c = t('cartPage');
  const { items, removeItem, setItemQuantity, clearCart, subtotal } = useCart();

  const [mode, setMode] = useState('pickup'); // 'pickup' ou 'delivery'
  const [slot, setSlot] = useState('asap');   // heure de retrait
  const [order, setOrder] = useState(null);   // la commande validée (étape 3)

  const fee = DELIVERY_MODES.find((m) => m.id === mode).fee;
  const total = subtotal + fee;

  // Nombre de créations (salades + jus) pour le sous-titre "(2 créations sur-mesure)"
  const creations = items.filter((i) => i.kind === 'salad' || i.kind === 'juice').length;

  // Bilan nutritionnel : on additionne ce qui est connu (salades et jus)
  let kcal = 0, protein = 0, fibre = 0;
  items.forEach((i) => {
    const d = i.details || {};
    kcal += (d.kcal || 0) * i.quantity;
    protein += (d.protein || 0) * i.quantity;
    fibre += (d.fibre || 0) * i.quantity;
  });

  // "Valider la commande" : pour l'instant, on affiche la confirmation et on vide le panier.
  // (L'enregistrement dans la table "orders" viendra avec la connexion client.)
  function handleValidate() {
    setOrder({ number: 'FM-' + Math.floor(1000 + Math.random() * 9000), total, mode, slot });
    clearCart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Fil des étapes en haut à droite
  const step = order ? 3 : 2;
  const Steps = (
    <ol className="flex items-center gap-2 bg-fm-mint rounded-full px-4 py-1.5 text-xs">
      {c.steps.map((label, index) => (
        <li key={label} className="flex items-center gap-2">
          {index > 0 && <span className="w-5 h-px bg-fm-pale"></span>}
          <span className={`flex items-center gap-1 ${index + 1 <= step ? 'text-fm-deep font-semibold' : 'text-gray-400'}`}>
            {index + 1 < step ? (
              <CheckCircle2 size={14} />
            ) : (
              <span className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center ${index + 1 === step ? 'bg-fm-deep text-white' : 'bg-white'}`}>
                {index + 1}
              </span>
            )}
            {label}
          </span>
        </li>
      ))}
    </ol>
  );

  // ===== Étape 3 : commande validée =====
  if (order) {
    return (
      <div className="max-w-300 mx-auto px-6 py-10">
        <div className="flex justify-end">{Steps}</div>
        <div className="max-w-lg mx-auto text-center bg-white rounded-3xl shadow-sm p-10 mt-8">
          <div className="w-16 h-16 rounded-full bg-fm-lime text-fm-deep flex items-center justify-center mx-auto">
            <Check size={32} />
          </div>
          <h1 className="text-3xl font-extrabold text-fm-deep mt-5">{c.thanksTitle}</h1>
          <p className="text-gray-600 mt-2">
            {c.orderNumber} <strong>{order.number}</strong> — {formatPrice(order.total, t('currency'))}
          </p>
          <p className="text-gray-600 mt-1">
            {order.mode === 'pickup' ? `${c.pickupAt} : ${c.slots[order.slot] || order.slot}` : c.deliveryText}
          </p>
          <Link to="/" className="inline-block mt-6 bg-fm-deep text-white font-bold rounded-full px-6 py-3 hover:bg-fm-leaf">
            {t('backHome')}
          </Link>
        </div>
      </div>
    );
  }

  // ===== Panier vide =====
  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-6 py-24 text-center">
        <ShoppingBag size={48} className="mx-auto text-fm-leaf" />
        <h1 className="text-3xl font-extrabold text-fm-deep mt-4">{c.emptyTitle}</h1>
        <p className="text-gray-500 mt-2">{c.emptyText}</p>
        <div className="flex flex-wrap justify-center gap-3 mt-6">
          <Link to="/salade" className="bg-fm-deep text-white font-bold rounded-full px-6 py-3 hover:bg-fm-leaf">{t('nav').salad}</Link>
          <Link to="/jus" className="bg-fm-orange text-white font-bold rounded-full px-6 py-3 hover:brightness-95">{t('nav').juice}</Link>
          <Link to="/boutique" className="bg-white text-fm-deep font-bold rounded-full px-6 py-3 border border-fm-pale">{t('nav').shop}</Link>
        </div>
      </div>
    );
  }

  // ===== Étape 2 : récapitulatif =====
  return (
    <div className="max-w-300 mx-auto px-6 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-fm-deep">{c.breadcrumb}</p>
        {Steps}
      </div>

      <div className="flex flex-wrap items-end justify-between gap-3 mt-6">
        <div>
          <p className="text-sm font-semibold tracking-wide text-fm-leaf">{c.kicker}</p>
          <h1 className="text-4xl font-extrabold text-fm-deep tracking-tight">
            {c.title}{' '}
            <span className="text-base font-normal text-gray-600">
              ({creations} {c.creations})
            </span>
          </h1>
        </div>
        <span className="flex items-center gap-1.5 bg-fm-mint text-fm-leaf text-sm font-semibold rounded-full px-3 py-1">
          <CheckCircle2 size={15} /> {c.freshBadge}
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px] mt-8">
        {/* ===== Colonne de gauche ===== */}
        <div className="flex flex-col gap-5">
          {items.map((item) => (
            <CartItem
              key={item.key}
              item={item}
              onQuantity={(q) => setItemQuantity(item.key, q)}
              onRemove={() => removeItem(item.key)}
            />
          ))}

          <CartExtras />

          <Link to="/salade" className="flex items-center gap-2 font-bold text-fm-deep hover:text-fm-leaf">
            <ArrowLeft size={18} className="rtl:rotate-180" /> {c.continue}
          </Link>
        </div>

        {/* ===== Colonne de droite ===== */}
        <aside className="self-start lg:sticky lg:top-24 flex flex-col gap-4">
          <div className="bg-white rounded-3xl p-5 shadow-sm">
            <h2 className="flex items-center gap-2 text-lg font-bold text-fm-deep">
              <MapPin size={18} className="text-fm-leaf" /> {c.receptionTitle}
            </h2>

            {/* Choix Click & Collect / Livraison */}
            <div className="grid grid-cols-2 gap-1 bg-fm-mint rounded-xl p-1 mt-3">
              {DELIVERY_MODES.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  className={`flex items-center justify-center gap-1.5 text-sm rounded-lg py-2 ${
                    mode === m.id ? 'bg-white font-semibold text-fm-deep shadow-sm' : 'text-gray-600'
                  }`}
                >
                  {m.id === 'pickup' ? <Store size={15} /> : <Bike size={15} />} {c.modes[m.id]}
                </button>
              ))}
            </div>

            {mode === 'pickup' ? (
              <>
                <div className="bg-fm-mint/60 rounded-xl p-3 mt-3 text-xs">
                  <p className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sm text-fm-deep">● {c.shopName}</span>
                    <span className="bg-fm-lime text-fm-deep font-semibold rounded-full px-2 py-0.5">{c.freePickup}</span>
                  </p>
                  <p className="text-gray-600 mt-1">{c.shopAddress}</p>
                  <p className="text-fm-leaf mt-0.5">{c.readyIn}</p>
                </div>
                <label className="block text-xs text-gray-600 mt-3">
                  {c.pickupTime}
                  <select
                    value={slot}
                    onChange={(e) => setSlot(e.target.value)}
                    className="w-full mt-1 bg-white border border-fm-pale rounded-xl px-3 py-2 text-sm text-fm-deep"
                  >
                    {PICKUP_SLOTS.map((s) => (
                      <option key={s} value={s}>{c.slots[s] || s}</option>
                    ))}
                  </select>
                </label>
              </>
            ) : (
              <p className="bg-fm-mint/60 rounded-xl p-3 mt-3 text-xs text-gray-600">{c.deliveryText}</p>
            )}

            {/* Bilan nutritionnel */}
            {kcal > 0 && (
              <div className="bg-fm-mint rounded-2xl p-3 mt-4">
                <p className="flex items-center gap-1.5 text-sm font-bold text-fm-deep">
                  <TrendingUp size={15} /> {c.nutritionTitle}
                </p>
                <div className="grid grid-cols-3 gap-2 mt-2 text-center">
                  {[
                    [Math.round(kcal), c.kcalTotal, 'text-fm-deep'],
                    [`${Math.round(protein)}g`, c.proteinTotal, 'text-fm-leaf'],
                    [`${Math.round(fibre)}g`, c.fibreTotal, 'text-fm-orange'],
                  ].map(([value, label, color]) => (
                    <div key={label} className="bg-white rounded-xl py-2">
                      <p className={`text-lg font-extrabold ${color}`}>{value}</p>
                      <p className="text-[9px] text-gray-500 uppercase">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Détail des prix */}
            <ul className="mt-4 space-y-2 text-sm">
              {items.map((item) => (
                <li key={item.key} className="flex justify-between gap-3 text-gray-700">
                  <span className="truncate">
                    {item.name_ar && lang === 'ar' ? item.name_ar : item.name}
                    {item.quantity > 1 && ` ×${item.quantity}`}
                  </span>
                  <span className="whitespace-nowrap">{formatPrice(item.price * item.quantity, t('currency'))}</span>
                </li>
              ))}
              <li className="flex justify-between gap-3 text-gray-700">
                <span>{mode === 'pickup' ? c.prepFee : c.deliveryFee}</span>
                <span className="font-bold text-fm-leaf">{fee === 0 ? c.free : formatPrice(fee, t('currency'))}</span>
              </li>
            </ul>

            <div className="bg-fm-mint rounded-2xl px-4 py-3 mt-4 flex items-center justify-between">
              <div>
                <p className="text-lg font-bold text-fm-deep">{c.total}</p>
                <p className="text-[10px] text-gray-500">{c.vat}</p>
              </div>
              <p className="text-2xl font-extrabold text-fm-deep">{formatPrice(total, t('currency'))}</p>
            </div>

            <button onClick={clearCart} className="block mx-auto text-xs text-gray-500 hover:text-fm-orange mt-3">
              {c.clear}
            </button>

            <button
              onClick={handleValidate}
              className="w-full mt-3 flex items-center justify-between bg-fm-orange text-white rounded-full ps-8 pe-5 py-4 shadow-lg hover:brightness-95"
            >
              <span className="text-start">
                <span className="block text-lg font-bold">{c.validate}</span>
                <span className="block text-sm">{c.total} : {formatPrice(total, t('currency'))}</span>
              </span>
              <ArrowRight className="rtl:rotate-180" />
            </button>

            <p className="flex items-center justify-center gap-1.5 text-[11px] text-gray-500 mt-3">
              <CreditCard size={13} /> {c.payments}
            </p>
            <p className="flex items-center justify-center gap-1.5 text-[11px] text-gray-500 mt-1 text-center">
              <ShieldCheck size={13} /> {c.guarantee}
            </p>
          </div>

          <div className="bg-fm-mint rounded-2xl p-4 flex items-center gap-3">
            <Headset className="text-fm-deep shrink-0" />
            <p className="text-xs text-gray-700">
              <strong className="block text-fm-deep">{c.helpTitle}</strong>
              {c.helpText}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Cart;
