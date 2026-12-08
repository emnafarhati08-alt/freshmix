// Routes de l'authentification : /api/auth/...
import { Router } from 'express';
import { login, me, register } from '../controllers/authController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.post('/register', register); // créer un compte
router.post('/login', login);       // se connecter
router.get('/me', requireAuth, me); // qui suis-je ? (il faut être connecté)

export default router;
