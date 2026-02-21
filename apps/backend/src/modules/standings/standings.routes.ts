import { Router } from 'express';
import { StandingsController } from './controllers/standings.controller';

const router = Router();
const controller = new StandingsController();

router.get('/:competitionId', (req, res) => controller.getByCompetition(req, res));

export default router;