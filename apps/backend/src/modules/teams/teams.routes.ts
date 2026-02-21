import { Router } from 'express';
import { TeamsController } from './controllers/teams.controller';
import { authenticate } from '../../shared/middleware/authenticate';

const router = Router();
const controller = new TeamsController();

// ATENÇÃO: As rotas devem estar assim para o Frontend encontrar
router.get('/', (req, res) => controller.getAll(req, res));
router.get('/:id', (req, res) => controller.getById(req, res));

// Rotas Administrativas
router.post('/', authenticate, (req, res) => controller.create(req, res));
router.put('/:id', authenticate, (req, res) => controller.update(req, res));
router.delete('/:id', authenticate, (req, res) => controller.delete(req, res));

export default router;