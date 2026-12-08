// Middleware "requireAuth" : laisse passer seulement un utilisateur connecté.
// Le front-end envoie son jeton dans l'en-tête :  Authorization: Bearer <jeton>
// Si le jeton est valide, on met { id, role } dans req.user pour la suite.
import jwt from 'jsonwebtoken';

export function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: 'Connexion requise' });
  }

  try {
    // jwt.verify vérifie la signature ET la date d'expiration
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: payload.id, role: payload.role };
    next(); // tout va bien : on passe à la route
  } catch {
    return res.status(401).json({ message: 'Session expirée, reconnectez-vous' });
  }
}
