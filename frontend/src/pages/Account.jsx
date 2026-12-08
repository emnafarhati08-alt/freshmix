// Page MON ESPACE (/mon-espace) : réservée aux clients connectés.
// Si personne n'est connecté, on envoie vers /connexion (puis on revient ici).
// Première version : bonjour + informations du compte + déconnexion.
// (Les commandes et les créations enregistrées viendront à l'étape suivante.)
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Gift, LogOut, Mail, Phone, Salad, CupSoda, Store } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

function Account() {
  const { t } = useLanguage();
  const a = t('auth');
  const { user, checking, logout } = useAuth();
  const navigate = useNavigate();

  // On attend la vérification du jeton avant de décider
  if (checking) return <p className="max-w-300 mx-auto px-6 py-10">{a.checking}</p>;

  // Pas connecté : direction la page de connexion, en retenant d'où l'on vient
  if (!user) return <Navigate to="/connexion" replace state={{ from: '/mon-espace' }} />;

  function handleLogout() {
    logout();
    navigate('/');
  }

  const shortcuts = [
    { to: '/salade', icon: <Salad size={20} />, label: t('nav').salad },
    { to: '/jus', icon: <CupSoda size={20} />, label: t('nav').juice },
    { to: '/boutique', icon: <Store size={20} />, label: t('nav').shop },
  ];

  return (
    <div className="max-w-300 mx-auto px-6 py-10">
      {/* Bandeau de bienvenue */}
      <section className="bg-linear-to-bl from-[#3A6B45] via-fm-deep to-fm-deep text-white rounded-[2rem] p-8 flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <span className="w-16 h-16 rounded-full bg-fm-lemon text-fm-deep text-2xl font-extrabold flex items-center justify-center">
            {user.first_name[0]}{user.last_name[0]}
          </span>
          <div>
            <p className="text-sm text-fm-lime">{a.welcome}</p>
            <h1 className="text-3xl font-extrabold">{user.first_name} {user.last_name}</h1>
          </div>
        </div>
        <button onClick={handleLogout} className="flex items-center gap-2 bg-white/10 hover:bg-white/20 rounded-full px-5 py-2.5 font-semibold">
          <LogOut size={16} className="rtl:rotate-180" /> {a.logout}
        </button>
      </section>

      <div className="grid gap-5 md:grid-cols-3 mt-6">
        {/* Mes informations */}
        <section className="bg-white rounded-3xl p-6 shadow-sm md:col-span-2">
          <h2 className="text-lg font-bold text-fm-deep">{a.infoTitle}</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-3"><Mail size={16} className="text-fm-leaf" /> {user.email}</li>
            <li className="flex items-center gap-3"><Phone size={16} className="text-fm-leaf" /> {user.phone || a.noPhone}</li>
          </ul>
          <h2 className="text-lg font-bold text-fm-deep mt-8">{a.shortcutsTitle}</h2>
          <div className="grid grid-cols-3 gap-3 mt-3">
            {shortcuts.map((s) => (
              <Link key={s.to} to={s.to} className="bg-fm-mint hover:bg-fm-pale rounded-2xl p-4 flex flex-col items-center gap-2 text-sm font-semibold text-fm-deep text-center">
                <span className="text-fm-leaf">{s.icon}</span> {s.label}
              </Link>
            ))}
          </div>
        </section>

        {/* Points fidélité */}
        <section className="bg-fm-mint rounded-3xl p-6">
          <Gift className="text-fm-orange" />
          <p className="text-sm text-gray-600 mt-3">{a.points}</p>
          <p className="text-4xl font-extrabold text-fm-deep">{user.loyalty_points}</p>
          <p className="text-xs text-gray-500 mt-2">{a.pointsText}</p>
        </section>
      </div>
    </div>
  );
}

export default Account;
