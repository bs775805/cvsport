import { Response } from 'express';
import { FavoritesService } from '../services/favorites.service';
import { AuthRequest } from '../../../shared/middleware/authenticate';

const favService = new FavoritesService();

export class FavoritesController {
  async toggle(req: AuthRequest, res: Response) {
    try {
      const { type, id } = req.body;
      const userId = req.user?.id as string;
      const result = await favService.toggleFavorite(userId, type, id);
      res.json({ success: true, data: result });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  }

  async getMine(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.id as string;
      const favs = await favService.getUserFavorites(userId);
      res.json({ success: true, data: favs });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
}