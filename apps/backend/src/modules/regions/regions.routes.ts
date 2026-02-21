import { Router } from 'express';
import { RegionsController } from './controllers/regions.controller';

const router = Router();
const controller = new RegionsController();

router.get('/', (req, res) => controller.getAll(req, res));
router.get('/:id', (req, res) => controller.getById(req, res));

export default router;