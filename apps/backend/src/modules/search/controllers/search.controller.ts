import { Request, Response } from 'express';
import { SearchService } from '../services/search.service';

const searchService = new SearchService();

export class SearchController {
  async handleSearch(req: Request, res: Response) {
    try {
      const { q, cat } = req.query; // Recebe q (termo) e cat (categoria)
      const results = await searchService.globalSearch(q as string, cat as string);
      res.json({ success: true, data: results });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
}