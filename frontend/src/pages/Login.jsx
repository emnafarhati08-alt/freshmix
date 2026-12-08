// Page CONNEXION / INSCRIPTION (/connexion).
// - à gauche : grande photo avec les avantages du compte
// - à droite : un formulaire avec 2 onglets : "Se connecter" et "Créer un compte"
// Après la connexion, on revient sur la page d'où l'on venait (ex. le panier).
import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Gift, Heart, Lock, Mail, Package, Phone, User } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import Logo from '../components/Logo';

// Un champ du formulaire : icône + texte d'aide + case de saisie
function Field({ icon, label, children }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-fm-deep">{label}</span>
      <span className="mt-1 flex items-center gap-2 bg-fm-cream border border-fm-pale rounded-xl px-3 focus-within:border-fm-leaf focus-within:ring-2 focus-within:ring-fm-pale">
        <span className="text-fm-leaf">{icon}</span>
        {children}
      </span>
    </label>
  );
}

const INPUT = 'w-full bg-transparent py-3 text-sm outline-none';

function Login() {
  const { lang, t } = useLanguage();
  const a = t('auth');
  const { user, login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Page à rouvrir après la connexion (envoyée par la page qui nous a redirigés)
  const from = location.state?.from || '/mon-espace';

  const [mode, setMode] = useState('login'); // 'login' ou 'register'
  const [form, setForm] = useState({ first_name: '', last_name: '', email: '', phone: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [sending, setSending] = useState(false); // true pendant l'envoi : bouton désactivé

  // Déjà connecté ? On n'a rien à faire ici.
  if (user) return <Navigate to={from} replace />;

  // Met à jour un champ du formulaire (name = nom du champ)
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(null);
  }

  function switchMode(newMode) {
    setMode(newMode);
    setError(null);
  }

  async function handleSubmit(e) {
    e.preventDefault(); // empêche le navigateur de recharger la page

    // Petite vérification avant d'envoyer (le serveur vérifie aussi)
    if (mode === 'register' && form.password.length < 8) {
      setError(a.errors.PASSWORD_SHORT);
      return;
    }

    setSending(true);
    try {
      if (mode === 'login') {
        await login(form.email, form.password);
      } else {
        await register({ ...form, preferred_language: lang });
      }
      navigate(from, { replace: true });
    } catch (err) {
      // On traduit le code d'erreur du serveur ; sinon message générique
      setError(a.errors[err.code] || a.errors.SERVER);
    } finally {
      setSending(false);
    }
  }

  const benefits = [
    { icon: <Heart size={18} />, text: a.benefits[0] },
    { icon: <Package size={18} />, text: a.benefits[1] },
    { icon: <Gift size={18} />, text: a.benefits[2] },
  ];

  return (
    <div className="max-w-300 mx-auto px-6 py-10">
      <div className="grid lg:grid-cols-2 bg-white rounded-[2rem] shadow-sm overflow-hidden">
        {/* ===== Colonne photo ===== */}
        <div className="relative hidden lg:block min-h-[600px]">
          <img src="/images/atelier-salade.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-fm-deep via-fm-deep/60 to-fm-deep/10"></div>
          <div className="relative h-full flex flex-col justify-end p-10 text-white">
            <p className="text-sm font-semibold tracking-wide text-fm-lemon">{a.kicker}</p>
            <h2 className="text-4xl font-extrabold leading-tight mt-2">{a.sideTitle}</h2>
            <ul className="mt-6 space-y-3">
              {benefits.map((b) => (
                <li key={b.text} className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center text-fm-lime">{b.icon}</span>
                  {b.text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ===== Colonne formulaire ===== */}
        <div className="p-8 md:p-12">
          <Logo />
          <h1 className="text-3xl font-extrabold text-fm-deep mt-8">
            {mode === 'login' ? a.loginTitle : a.registerTitle}
          </h1>
          <p className="text-gray-500 mt-1">{mode === 'login' ? a.loginText : a.registerText}</p>

          {/* Onglets */}
          <div className="grid grid-cols-2 gap-1 bg-fm-mint rounded-full p-1 mt-6">
            {['login', 'register'].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => switchMode(m)}
                className={`rounded-full py-2 text-sm font-semibold ${mode === m ? 'bg-fm-deep text-white' : 'text-fm-deep'}`}
              >
                {a.tabs[m]}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === 'register' && (
              <div className="grid gap-4 sm:grid-cols-2">
                <Field icon={<User size={16} />} label={a.firstName}>
                  <input name="first_name" value={form.first_name} onChange={handleChange} required autoComplete="given-name" className={INPUT} />
                </Field>
                <Field icon={<User size={16} />} label={a.lastName}>
                  <input name="last_name" value={form.last_name} onChange={handleChange} required autoComplete="family-name" className={INPUT} />
                </Field>
              </div>
            )}

            <Field icon={<Mail size={16} />} label={a.email}>
              <input type="email" dir="ltr" name="email" value={form.email} onChange={handleChange} required autoComplete="email" placeholder="nom@exemple.tn" className={INPUT} />
            </Field>

            {mode === 'register' && (
              <Field icon={<Phone size={16} />} label={a.phone}>
                <input type="tel" dir="ltr" name="phone" value={form.phone} onChange={handleChange} autoComplete="tel" placeholder="+216 …" className={INPUT} />
              </Field>
            )}

            <Field icon={<Lock size={16} />} label={a.password}>
              <input
                type={showPassword ? 'text' : 'password'}
                dir="ltr"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                className={INPUT}
              />
              {/* Bouton œil : afficher / cacher le mot de passe */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? a.hidePassword : a.showPassword}
                className="text-gray-400 hover:text-fm-deep"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </Field>
            {mode === 'register' && <p className="text-xs text-gray-500 -mt-2">{a.passwordHint}</p>}

            {error && <p className="bg-fm-orange/20 text-fm-deep text-sm rounded-xl p-3">{error}</p>}

            <button
              type="submit"
              disabled={sending}
              className="w-full bg-fm-deep text-white font-bold rounded-full py-3 hover:bg-fm-leaf disabled:opacity-60"
            >
              {sending ? a.sending : mode === 'login' ? a.loginButton : a.registerButton}
            </button>
          </form>

          <p className="text-sm text-gray-500 text-center mt-6">
            {mode === 'login' ? a.noAccount : a.haveAccount}{' '}
            <button
              type="button"
              onClick={() => switchMode(mode === 'login' ? 'register' : 'login')}
              className="font-semibold text-fm-leaf hover:underline"
            >
              {mode === 'login' ? a.tabs.register : a.tabs.login}
            </button>
          </p>

          {/* Aide pour la démonstration (comptes du script 05_comptes_demo.sql) */}
          {mode === 'login' && (
            <p className="text-xs text-gray-500 text-center bg-fm-cream rounded-xl p-3 mt-4">
              {a.demo} <strong>sarra@example.com</strong> / <strong>freshmix123</strong>
            </p>
          )}

          <Link to="/" className="block text-center text-sm text-fm-deep hover:text-fm-leaf mt-6">
            {t('backHome')}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
