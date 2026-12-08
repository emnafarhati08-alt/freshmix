// Petit titre au-dessus des grands titres de section.
// - avec "pill"  : [Méthode] COMMENT ÇA MARCHE ?   (étiquette vert foncé + texte vert)
// - avec "dot"   : • VOS CRÉATIONS                  (rond vert + texte vert)
// - sans rien    : INSPIRATIONS DU CHEF
function SectionKicker({ pill, dot, children }) {
  return (
    <p className="flex items-center gap-2 text-sm font-semibold tracking-wide text-fm-leaf">
      {pill && (
        <span className="bg-fm-deep text-white text-xs font-semibold tracking-normal rounded-full px-3 py-1">
          {pill}
        </span>
      )}
      {dot && <span className="w-2.5 h-2.5 rounded-full bg-fm-leaf"></span>}
      {children}
    </p>
  );
}

export default SectionKicker;
