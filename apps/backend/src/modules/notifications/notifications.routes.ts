import { Router } from 'express';
import { NotificationsController } from './controllers/notifications.controller';
import { authenticate } from '../../shared/middleware/authenticate';

const router = Router();
const controller = new NotificationsController();

// Todas as rotas de notificações exigem login
router.get('/', authenticate, (req, res) => controller.getMyNotifications(req, res));
router.patch('/:id/read', authenticate, (req, res) => controller.markRead(req, res));

export default router;