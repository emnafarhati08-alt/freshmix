// Controller de l'authentification : inscription, connexion, profil.
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import db from '../db.js';

// Colonnes renvoyées au front-end (JAMAIS password_hash)
const PUBLIC_COLUMNS = 'id, first_name, last_name, email, phone, role, preferred_language, loyalty_points';

// Fabrique le jeton de connexion (il contient seulement l'id et le rôle)
function createToken(user) {
  return jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
}

// Vérifie qu'un e-mail a une forme correcte (texte@texte.texte)
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// POST /api/auth/register  { first_name, last_name, email, password, phone? }
export async function register(req, res) {
  try {
    const first_name = (req.body.first_name || '').trim();
    const last_name = (req.body.last_name || '').trim();
    const email = (req.body.email || '').trim().toLowerCase();
    const password = req.body.password || '';
    const phone = (req.body.phone || '').trim() || null;
    const language = req.body.preferred_language === 'ar' ? 'ar' : 'fr';

    // 1) Vérification des champs (on vérifie AUSSI côté serveur, jamais seulement dans React)
    if (!first_name || !last_name) {
      return res.status(400).json({ code: 'NAME_REQUIRED', message: 'Nom et prénom obligatoires' });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ code: 'EMAIL_INVALID', message: 'E-mail invalide' });
    }
    if (password.length < 8) {
      return res.status(400).json({ code: 'PASSWORD_SHORT', message: 'Mot de passe : 8 caractères minimum' });
    }

    // 2) L'e-mail est-il déjà utilisé ?
    const [existing] = await db.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(409).json({ code: 'EMAIL_TAKEN', message: 'Cet e-mail a déjà un compte' });
    }

    // 3) On hache le mot de passe (10 = niveau de difficulté du calcul)
    const password_hash = await bcrypt.hash(password, 10);

    // 4) On enregistre le nouveau client
    const [result] = await db.query(
      `INSERT INTO users (first_name, last_name, email, password_hash, phone, role, preferred_language)
       VALUES (?, ?, ?, ?, ?, 'customer', ?)`,
      [first_name, last_name, email, password_hash, phone, language]
    );

    const [rows] = await db.query(`SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = ?`, [result.insertId]);
    const user = rows[0];
    res.status(201).json({ token: createToken(user), user });
  } catch (error) {
    console.error('Erreur register :', error.message);
    res.status(500).json({ message: 'Erreur serveur' });
  }
}

// POST /api/auth/login  { email, password }
export async function login(req, res) {
  try {
    const email = (req.body.email || '').trim().toLowerCase();
    const password = req.body.password || '';

    const [rows] = await db.query(
      `SELECT ${PUBLIC_COLUMNS}, password_hash, is_active FROM users WHERE email = ?`,
      [email]
    );
    const user = rows[0];

    // Même message si l'e-mail n'existe pas OU si le mot de passe est faux :
    // on ne dit pas à un pirate quels e-mails existent.
    const passwordOk = user ? await bcrypt.compare(password, user.password_hash) : false;
    if (!user || !passwordOk || !user.is_active) {
      return res.status(401).json({ code: 'BAD_CREDENTIALS', message: 'E-mail ou mot de passe incorrect' });
    }

    // On retire les colonnes privées avant d'envoyer l'utilisateur
    delete user.password_hash;
    delete user.is_active;
    res.json({ token: createToken(user), user });
  } catch (error) {
    console.error('Erreur login :', error.message);
    res.status(500).json({ message: 'Erreur serveur' });
  }
}

// GET /api/auth/me  (route protégée par requireAuth)
// Renvoie l'utilisateur connecté : sert à "se souvenir" de la connexion au rechargement.
export async function me(req, res) {
  try {
    const [rows] = await db.query(`SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = ? AND is_active = 1`, [req.user.id]);
    if (rows.length === 0) {
      return res.status(401).json({ message: 'Compte introuvable' });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error('Erreur me :', error.message);
    res.status(500).json({ message: 'Erreur serveur' });
  }
}
