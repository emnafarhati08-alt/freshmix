// server.js : point de départ. On lit le fichier .env puis on démarre le serveur.
import 'dotenv/config'; // doit rester en PREMIER : charge les variables du fichier .env
import app from './app.js';

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Serveur FreshMix démarré sur http://localhost:${PORT}`);
});
