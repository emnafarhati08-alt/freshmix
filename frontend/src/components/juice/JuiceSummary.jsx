// Colonne de droite de "Créer mon jus" : la bouteille, le nom, les valeurs
// nutritionnelles, le total et les boutons.
import { useState } from 'react';
import { Pencil, Share2, ShoppingCart, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { formatPrice } from '../../utils/formatPrice';
import { DEPOSIT } from '../../data/juiceSettings';

// Mélange les couleurs des ingrédients selon leur pourcentage
// (ex. 50% orange + 50% jaune → orange clair). Renvoie une couleur CSS.
function mixColor(mix) {
  if (mix.length === 0) return '#E6F2E2';
  let r = 0, g = 0, b = 0, total = 0;
  mix.forEach(({ ingredient, percent }) => {
    const hex = ingredient.color_hex || '#5B914C';
    r += parseInt(hex.slice(1, 3), 16) * percent;
    g += parseInt(hex.slice(3, 5), 16) * percent;
    b += parseInt(hex.slice(5, 7), 16) * percent;
    total += percent;
  });
  return `rgb(${Math.round(r / total)}, ${Math.round(g / total)}, ${Math.round(b / total)})`;
}

function JuiceSummary({ mix, format, name, onRename, nutrition, total, message, onAdd, onShare }) {
  const { t } = useLanguage();
  const j = t('juice');
  const [editing, setEditing] = useState(false); // le nom est-il en train d'être modifié ?

  const color = mixColor(mix);
  let filled = 0; // hauteur du liquide = pourcentage rempli
  mix.forEach(({ percent }) => (filled += percent));

  return (
    <aside className="bg-white rounded-3xl p-5 shadow-sm self-start lg:sticky lg:top-24">
      {/* La bouteille, dessinée en CSS : le liquide monte avec le mix */}
      <div className="bg-linear-to-b from-fm-mint to-white rounded-2xl py-6 flex justify-center">
        <div className="flex flex-col items-center">
          <div className="w-12 h-6 bg-fm-pale rounded-t-md"></div>
          <div className="relative w-36 h-52 bg-white border-4 border-white rounded-[2rem] shadow-lg overflow-hidden">
            <div
              className="absolute bottom-0 inset-x-0 transition-all duration-500"
              style={{ height: `${filled}%`, backgroundColor: color }}
            ></div>
            {/* étiquette de la bouteille */}
            <div className="absolute inset-x-3 bottom-8 bg-white/95 rounded-xl p-2 text-center">
              <p className="text-[9px] font-bold tracking-widest text-fm-leaf">FRESHMIX</p>
              <p className="text-xs font-bold text-fm-deep truncate">{name}</p>
              <p className="text-[10px] text-gray-500">{format} ml</p>
            </div>
          </div>
        </div>
      </div>

      {/* Nom du jus, modifiable */}
      <div className="flex items-center justify-between gap-2 mt-4">
        {editing ? (
          <input
            autoFocus
            value={name}
            onChange={(e) => onRename(e.target.value)}
            onBlur={() => setEditing(false)}
            onKeyDown={(e) => e.key === 'Enter' && setEditing(false)}
            maxLength={40}
            className="flex-1 font-bold text-fm-deep border-b-2 border-fm-leaf outline-none bg-transparent"
          />
        ) : (
          <h2 className="flex items-center gap-1.5 text-lg font-bold text-fm-deep">
            <ShieldCheck size={18} className="text-fm-leaf" /> {name}
          </h2>
        )}
        <button
          onClick={() => setEditing(true)}
          className="flex items-center gap-1 text-xs font-semibold text-fm-deep bg-fm-mint rounded-full px-2.5 py-1"
        >
          <Pencil size={12} /> {j.rename}
        </button>
      </div>

      {/* Valeurs nutritionnelles */}
      <div className="bg-fm-mint rounded-2xl p-4 mt-4">
        <p className="text-sm font-bold text-fm-deep">{j.nutritionTitle}</p>
        <div className="grid grid-cols-4 gap-2 mt-3">
          {['kcal', 'carbs', 'protein', 'fibre'].map((key) => (
            <div key={key} className="bg-white rounded-xl py-2 text-center">
              <p className={`font-extrabold ${key === 'kcal' ? 'text-fm-deep' : 'text-fm-leaf'}`}>
                {nutrition[key]}
                {key !== 'kcal' && 'g'}
              </p>
              <p className="text-[10px] text-gray-500">{j.nutrients[key]}</p>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-gray-500 mt-2">{j.noSugar}</p>
      </div>

      {/* Total */}
      <div className="bg-fm-mint rounded-2xl px-4 py-3 mt-4 flex items-center justify-between">
        <div>
          <p className="font-bold text-fm-deep">{j.total}</p>
          <p className="text-[10px] text-gray-500">{j.vat}</p>
        </div>
        <p className="text-2xl font-extrabold text-fm-deep">{formatPrice(total, t('currency'))}</p>
      </div>
      <p className="text-xs text-fm-leaf mt-2">
        {j.deposit} (+{formatPrice(DEPOSIT, t('currency'))})
      </p>

      {/* Boutons */}
      <button
        onClick={onAdd}
        className="w-full mt-3 flex items-center justify-center gap-2 bg-fm-orange text-white font-bold rounded-full py-3 shadow-md hover:brightness-95"
      >
        <ShoppingCart size={18} /> {j.addToCart}
      </button>
      <button
        onClick={onShare}
        className="w-full mt-2 flex items-center justify-center gap-2 bg-fm-mint text-sm font-semibold text-fm-deep rounded-full py-2 hover:bg-fm-pale"
      >
        <Share2 size={14} /> {j.share}
      </button>

      {message && (
        <p
          className={`mt-2 text-sm rounded-xl p-3 ${
            message.type === 'error' ? 'bg-fm-orange/20 text-fm-deep' : 'bg-fm-mint text-fm-deep'
          }`}
        >
          {message.text}
        </p>
      )}
    </aside>
  );
}

export default JuiceSummary;
