// Connexion à la base MySQL.
// On crée un "pool" : un petit groupe de connexions réutilisées,
// plus rapide que d'ouvrir une nouvelle connexion à chaque requête.
import mysql from 'mysql2/promise';

const db = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  charset: 'utf8mb4', // indispensable pour l'arabe et les accents
  connectionLimit: 10,
  decimalNumbers: true, // renvoie les prix comme des nombres (2.5) et non du texte ("2.500")
});

export default db;
