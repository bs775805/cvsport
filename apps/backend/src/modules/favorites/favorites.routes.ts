import { Router } from 'express';
import { FavoritesController } from './controllers/favorites.controller';
import { authenticate } from '../../shared/middleware/authenticate';

const router = Router();
const controller = new FavoritesController();

router.get('/mine', authenticate, (req, res) => controller.getMine(req, res));
router.post('/toggle', authenticate, (req, res) => controller.toggle(req, res));

export default router;