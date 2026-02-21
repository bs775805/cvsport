import { Router } from 'express';
import { AuthController } from './controllers/auth.controller';

const router = Router();
const authController = new AuthController();

// Define que quando alguém enviar um POST para /register, o controller responde
router.post('/register', (req, res) => authController.register(req, res));
router.post('/login', (req, res) => authController.login(req, res));

export default router;