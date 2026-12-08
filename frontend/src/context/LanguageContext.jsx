// LanguageContext : partage la langue choisie (fr ou ar) avec TOUTES les pages.
// N'importe quel composant peut écrire :
//   const { lang, t, toggleLanguage } = useLanguage();
import { createContext, useContext, useEffect, useState } from 'react';
import fr from '../lang/fr';
import ar from '../lang/ar';

// Les fichiers de traduction, rangés par code de langue
const translations = { fr, ar };

// 1) On crée le "canal" de partage
const LanguageContext = createContext();

// 2) Le Provider : il entoure l'application et fournit la langue
export function LanguageProvider({ children }) {
  // Langue de départ : celle sauvegardée dans le navigateur, sinon le français
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'fr');

  // À chaque changement de langue :
  // - on met à jour <html lang="..." dir="..."> (rtl = de droite à gauche pour l'arabe)
  // - on sauvegarde le choix pour la prochaine visite
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('lang', lang);
  }, [lang]);

  // Passe du français à l'arabe, ou de l'arabe au français
  function toggleLanguage() {
    setLang(lang === 'fr' ? 'ar' : 'fr');
  }

  // t('loading') renvoie le texte "loading" dans la langue actuelle
  function t(key) {
    return translations[lang][key] ?? key; // si la clé manque, on affiche la clé
  }

  return (
    <LanguageContext.Provider value={{ lang, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

// 3) Raccourci pour lire la langue dans un composant
export function useLanguage() {
  return useContext(LanguageContext);
}
