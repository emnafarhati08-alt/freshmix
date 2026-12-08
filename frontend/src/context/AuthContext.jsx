// AuthContext : qui est connecté ? (comme LanguageContext et CartContext)
// N'importe quel composant peut écrire :
//   const { user, login, register, logout, checking } = useAuth();
// - user     : l'utilisateur connecté, ou null
// - checking : true au démarrage, pendant qu'on vérifie le jeton sauvegardé
import { createContext, useContext, useEffect, useState } from 'react';
import { getMe, loginUser, registerUser } from '../services/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // On ne vérifie au démarrage que s'il y a un jeton sauvegardé
  const [checking, setChecking] = useState(() => Boolean(localStorage.getItem('token')));

  // Au démarrage : s'il y a un jeton sauvegardé, on demande au serveur qui on est.
  // Si le jeton est expiré ou faux, on l'oublie.
  useEffect(() => {
    if (!localStorage.getItem('token')) return;
    getMe()
      .then((me) => setUser(me))
      .catch(() => localStorage.removeItem('token'))
      .finally(() => setChecking(false));
  }, []);

  // Garde le jeton (pour les prochaines requêtes et visites) et l'utilisateur
  function saveSession({ token, user: loggedUser }) {
    localStorage.setItem('token', token);
    setUser(loggedUser);
    return loggedUser;
  }

  async function login(email, password) {
    return saveSession(await loginUser(email, password));
  }

  async function register(data) {
    return saveSession(await registerUser(data));
  }

  function logout() {
    localStorage.removeItem('token');
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, checking, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
