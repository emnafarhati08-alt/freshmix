// Pied de page, comme la maquette : 4 colonnes + une barre vert clair en bas.
import { Link } from 'react-router-dom';
import { Store, ShieldPlus } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Logo from './Logo';

// Adresses des liens de la colonne "Navigation" (même ordre que dans fr.js)
const NAV_PATHS = ['/salade', '/jus', '/', '/boutique'];

function Footer() {
  const { t } = useLanguage();
  const f = t('footer'); // tous les textes du pied de page

  return (
    <footer className="fm-footer-bg border-t border-fm-pale/60">
      <div className="max-w-300 mx-auto px-6 py-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {/* Colonne 1 : logo + phrase */}
        <div>
          <Logo large />
          <p className="text-[15px] text-gray-800 leading-relaxed mt-4">{f.about}</p>
        </div>

        {/* Colonne 2 : navigation */}
        <div>
          <h3 className="text-lg font-bold text-fm-deep mb-3">{f.navTitle}</h3>
          <ul className="space-y-2">
            {f.navLinks.map((label, i) => (
              <li key={i}>
                <Link to={NAV_PATHS[i]} className="text-[15px] text-gray-800 hover:text-fm-leaf">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Colonne 3 : Click & Collect */}
        <div>
          <h3 className="flex items-center gap-2 text-lg font-bold text-fm-deep mb-3">
            <Store size={20} className="text-fm-leaf" /> {f.collectTitle}
          </h3>
          <p className="text-[15px] text-gray-700">{f.collectHours}</p>
          <p className="text-[15px] text-gray-700 mt-3 leading-relaxed">{f.collectText}</p>
        </div>

        {/* Colonne 4 : nutrition */}
        <div>
          <h3 className="flex items-center gap-2 text-lg font-bold text-fm-deep mb-3">
            <ShieldPlus size={20} className="text-fm-leaf" /> {f.nutritionTitle}
          </h3>
          <p className="text-[15px] text-gray-700 leading-relaxed">{f.nutritionText}</p>
          <a href="#" className="inline-block text-sm font-semibold text-fm-leaf mt-2 hover:underline">
            {f.nutritionLink}
          </a>
        </div>
      </div>

      {/* Barre du bas : copyright + liens légaux */}
      <div className="bg-fm-mint/70 border-t border-fm-pale/60">
        <div className="max-w-300 mx-auto px-6 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <p className="text-gray-700">{f.copyright}</p>
          <div className="flex gap-4 font-medium text-gray-800">
            {f.legal.map((label) => (
              <a key={label} href="#" className="hover:text-fm-leaf">{label}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
