import { Router } from 'express';
import { SearchController } from './controllers/search.controller';

const router = Router();
const controller = new SearchController();

router.get('/', (req: any, res: any) => controller.handleSearch(req, res));

export default router;