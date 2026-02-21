import { Request, Response } from 'express';
import { CompetitionsService } from '../services/competitions.service';

const competitionsService = new CompetitionsService();

export class CompetitionsController {
  async getAll(req: Request, res: Response) {
    try {
      const { regionId } = req.query; // Permite filtrar via ?regionId=...
      const comps = await competitionsService.getAll(regionId as string);
      res.json({ success: true, data: comps });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const comp = await competitionsService.create(req.body);
      res.status(201).json({ success: true, data: comp });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  }
}