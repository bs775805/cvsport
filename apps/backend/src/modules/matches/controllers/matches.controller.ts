import { Request, Response } from 'express';
import { MatchesService } from '../services/matches.service';

const matchesService = new MatchesService();

export class MatchesController {
  async getAll(req: Request, res: Response) {
    try {
      const { status, date } = req.query;
      const matches = await matchesService.getAll(status, date as string);
      res.json({ success: true, data: matches });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const id = req.params.id as string;
      const match = await matchesService.getById(id);
      
      if (!match) {
        return res.status(404).json({ success: false, error: 'Jogo não encontrado' });
      }
      
      res.json({ success: true, data: match });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
}