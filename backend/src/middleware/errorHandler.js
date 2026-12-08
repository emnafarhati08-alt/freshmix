// Un "middleware" est une fonction qui s'exécute entre la requête et la réponse.
// Ici : si aucune route ne correspond à l'adresse demandée, on renvoie une erreur 404.
export function notFound(req, res) {
  res.status(404).json({ message: `Route introuvable : ${req.method} ${req.originalUrl}` });
}

// Plus tard, on ajoutera ici d'autres middlewares (ex. vérifier qu'un utilisateur est connecté).
