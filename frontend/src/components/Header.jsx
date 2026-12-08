// En-tête du site, comme la maquette Figma :
// logo | menu dans une "pilule" blanche | recherche + panier + compte (+ bouton FR/AR)
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Search, ShoppingBag, User } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import Logo from './Logo';
import { formatPrice } from '../utils/formatPrice';
import LanguageSwitcher from './LanguageSwitcher';

// Les liens du menu : l'adresse de la page + la clé de traduction
const LINKS = [
  { to: '/', key: 'home' },
  { to: '/salade', key: 'salad' },
  { to: '/jus', key: 'juice' },
  { to: '/boutique', key: 'shop' },
  { to: '/decouvrir', key: 'discover' },
];

function Header() {
  const { t } = useLanguage();
  const { count, subtotal } = useCart(); // nombre d'articles et total du panier
  const { user } = useAuth(); // client connecté (ou null)
  const [open, setOpen] = useState(false); // menu ouvert sur mobile ?

  // Style d'un lien : pilule vert foncé si c'est la page actuelle
  function linkClass({ isActive }) {
    const base = 'px-4 py-2 rounded-full text-[15px] font-medium whitespace-nowrap';
    return isActive
      ? `${base} bg-fm-deep text-white`
      : `${base} text-fm-deep hover:bg-fm-cream`;
  }

  return (
    <header className="bg-white/85 backdrop-blur-md shadow-sm sticky top-0 z-20">
      <div className="max-w-300 mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <Logo />

        {/* Menu grand écran : une pilule blanche avec les liens */}
        <nav className="hidden lg:flex items-center gap-1 bg-white rounded-full p-1 shadow-sm">
          {LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} end className={linkClass}>
              {t('nav')[link.key]}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Barre de recherche (elle sera branchée plus tard) */}
          <label className="hidden xl:flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 w-40">
            <Search size={16} className="text-gray-500" />
            <input
              type="text"
              placeholder={t('searchPlaceholder')}
              className="w-full text-sm outline-none bg-transparent"
            />
          </label>

          {/* Panier */}
          {/* Panier vide : rond vert clair. Panier rempli : pilule foncée avec le nombre et le total */}
          {count === 0 ? (
            <Link
              to="/panier"
              aria-label={t('cart')}
              className="w-10 h-10 rounded-full bg-fm-mint text-fm-leaf flex items-center justify-center"
            >
              <ShoppingBag size={18} />
            </Link>
          ) : (
            <Link
              to="/panier"
              aria-label={t('cart')}
              className="flex items-center gap-2 h-10 rounded-full bg-fm-deep text-white ps-3 pe-4"
            >
              <ShoppingBag size={18} />
              <span className="min-w-5 h-5 px-1 rounded-full bg-fm-lemon text-fm-deep text-[11px] font-bold flex items-center justify-center">
                {count}
              </span>
              <span className="hidden sm:inline text-sm font-bold whitespace-nowrap">{formatPrice(subtotal, t('currency'))}</span>
            </Link>
          )}

          {/* Mon espace */}
          <Link
            to="/mon-espace"
            aria-label={t('account')}
            title={user ? `${user.first_name} ${user.last_name}` : t('login')}
            className={`w-10 h-10 rounded-full flex items-center justify-center ${
              user ? 'bg-fm-lemon text-fm-deep text-sm font-extrabold' : 'bg-fm-mint border border-fm-pale text-fm-deep'
            }`}
          >
            {/* Connecté : les initiales. Sinon : l'icône */}
            {user ? `${user.first_name[0]}${user.last_name[0]}` : <User size={18} />}
          </Link>

          <LanguageSwitcher />

          {/* Bouton menu (seulement sur petit écran) */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-fm-deep"
            aria-label={t('openMenu')}
          >
            <Menu size={28} />
          </button>
        </div>
      </div>

      {/* Menu mobile, affiché quand open = true */}
      {open && (
        <nav className="lg:hidden flex flex-col gap-1 px-6 pb-4">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              {t('nav')[link.key]}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}

export default Header;
