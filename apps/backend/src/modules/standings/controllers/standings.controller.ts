import { Request, Response } from 'express';
import { StandingsService } from '../services/standings.service';

const standingsService = new StandingsService();

export class StandingsController {
  async getByCompetition(req: Request, res: Response) {
    try {
      const competitionId = req.params.competitionId as string;
      const standings = await standingsService.getByCompetition(competitionId);
      res.json({ success: true, data: standings });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
}