// Logo FreshMix : image complète (la cheffe + "FreshMix" + le slogan).
// - En haut (en-tête) : taille compacte          → large = false
// - En bas (pied de page) : un peu plus grand      → large = true
// mix-blend-multiply efface le fond blanc de l'image pour qu'elle se fonde dans les dégradés.
import { Link } from 'react-router-dom';

function Logo({ large = false }) {
  return (
    <Link to="/" className="shrink-0" aria-label="FreshMix">
      <img
        src="/images/freshmix-logo.png"
        alt="FreshMix — Créez, Mixez, Savourez"
        className={`${large ? 'h-24' : 'h-14'} w-auto object-contain mix-blend-multiply`}
      />
    </Link>
  );
}

export default Logo;
