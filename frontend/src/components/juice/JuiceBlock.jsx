// Bloc blanc d'une étape de "Créer mon jus" : icône + titre (+ texte à droite, + petite phrase).
function JuiceBlock({ icon, title, right, hint, children }) {
  return (
    <section className="bg-white rounded-3xl p-5 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-lg font-bold text-fm-deep">
          <span className="text-fm-leaf">{icon}</span> {title}
        </h2>
        {right && <span className="text-xs text-gray-500 text-end">{right}</span>}
      </div>
      {hint && <p className="text-xs text-gray-500 mt-0.5">{hint}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default JuiceBlock;
