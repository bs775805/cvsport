import { Router } from 'express';
import { CompetitionsController } from './controllers/competitions.controller';
import { authenticate } from '../../shared/middleware/authenticate';
import { authorize } from '../../shared/middleware/authorize';

const router = Router();
const controller = new CompetitionsController();

// Qualquer pessoa pode ver as competições
router.get('/', (req, res) => controller.getAll(req, res));

// Só Admins podem criar competições (Protegido pelos Middlewares da Tarefa 10)
router.post('/', authenticate, authorize('matches', 'delete'), (req, res) => controller.create(req, res));

export default router;