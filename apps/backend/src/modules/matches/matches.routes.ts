import { Router } from 'express';
import { MatchesController } from './controllers/matches.controller';

const router = Router();
const controller = new MatchesController();

router.get('/', (req, res) => controller.getAll(req, res));
router.get('/:id', (req, res) => controller.getById(req, res));

export default router;