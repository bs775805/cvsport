import { Router } from 'express';
import { NewsController } from './controllers/news.controller';
import { authenticate } from '../../shared/middleware/authenticate';
import { authorize } from '../../shared/middleware/authorize';

const router = Router();
const controller = new NewsController();

// Acesso Público
router.get('/', (req, res) => controller.getAll(req, res));
router.get('/:slug', (req, res) => controller.getBySlug(req, res));

// Acesso Protegido (Só Jornalistas ou Admins)
router.post('/', authenticate, authorize('news', 'create'), (req, res) => controller.create(req, res));
router.delete('/:id', authenticate, authorize('news', 'delete'), (req, res) => controller.delete(req, res));

export default router;