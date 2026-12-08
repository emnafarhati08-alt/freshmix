// Page provisoire pour les rubriques pas encore construites
// (Boutique, Créer ma salade, Créer mon jus, Découvrir, Mon espace).
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

function ComingSoon() {
  const { t } = useLanguage();

  return (
    <div className="max-w-xl mx-auto px-6 py-24 text-center">
      <div className="w-14 h-1 bg-fm-orange rounded-full mx-auto mb-6"></div>
      <h1 className="text-3xl font-bold text-fm-deep">{t('comingSoonTitle')}</h1>
      <p className="text-gray-500 mt-3">{t('comingSoonText')}</p>
      <Link to="/" className="inline-block mt-8 bg-fm-deep text-white font-bold rounded-full px-6 py-3 hover:bg-fm-leaf">
        {t('backHome')}
      </Link>
    </div>
  );
}

export default ComingSoon;
