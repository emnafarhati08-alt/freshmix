// Cadre blanc d'un bloc de la page : numéro rond + titre + petite phrase + badge.
// Le contenu du bloc (les cartes ou les lignes) est passé dans "children".
// wide = true → le bloc prend toute la largeur (sinon : une demi-largeur, ex. Toppings | Sauces)
function SaladSection({ number, title, hint, badge, wide, children }) {
  return (
    <section className={`bg-white rounded-3xl p-6 shadow-sm ${wide ? 'md:col-span-2' : ''}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="w-8 h-8 shrink-0 rounded-full bg-fm-deep text-white font-bold flex items-center justify-center">
            {number}
          </span>
          <div>
            <h2 className="text-xl font-bold text-fm-deep">{title}</h2>
            <p className="text-sm text-gray-500">{hint}</p>
          </div>
        </div>

        {/* Badge vert clair, ex. "2 choisis" (seulement s'il y a quelque chose à dire) */}
        {badge && (
          <span className="shrink-0 bg-fm-mint text-fm-leaf text-xs font-semibold rounded-full px-3 py-1">
            {badge}
          </span>
        )}
      </div>

      <div className="mt-5">{children}</div>
    </section>
  );
}

export default SaladSection;
