// Petit bouton rond qui bascule entre le français et l'arabe.
import { useLanguage } from '../context/LanguageContext';

function LanguageSwitcher() {
  const { t, toggleLanguage } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      title={t('switchLanguageLabel')}
      aria-label={t('switchLanguageLabel')}
      className="w-10 h-10 rounded-full bg-white border border-fm-pale text-fm-deep text-sm font-bold hover:bg-fm-pale"
    >
      {t('switchLanguage')}
    </button>
  );
}

export default LanguageSwitcher;
