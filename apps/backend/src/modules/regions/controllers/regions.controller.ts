import { Request, Response } from 'express';
import { RegionsService } from '../services/regions.service';

const regionsService = new RegionsService();

export class RegionsController {
  async getAll(req: Request, res: Response) {
    try {
      const regions = await regionsService.getAll();
      res.json({ success: true, data: regions });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const id = req.params.id as string; // Forçamos o tipo para string
      const region = await regionsService.getById(id);
      
      if (!region) {
        return res.status(404).json({ success: false, error: 'Região não encontrada' });
      }
      
      res.json({ success: true, data: region });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
}