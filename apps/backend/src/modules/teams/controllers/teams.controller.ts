import { Request, Response } from 'express';
import { TeamsService } from '../services/teams.service';

const teamsService = new TeamsService();

export class TeamsController {
  async getAll(req: Request, res: Response) {
    try {
      const teams = await teamsService.getAll();
      res.json({ success: true, data: teams });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const id = req.params.id as string;
      const team = await teamsService.getById(id);
      if (!team) return res.status(404).json({ success: false, error: 'Equipa não encontrada' });
      res.json({ success: true, data: team });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const team = await teamsService.create(req.body);
      res.status(201).json({ success: true, data: team });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const id = req.params.id as string;
      const team = await teamsService.update(id, req.body);
      res.json({ success: true, data: team });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const id = req.params.id as string;
      await teamsService.delete(id);
      res.json({ success: true, message: 'Equipa eliminada' });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  }
}