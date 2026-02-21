import { Request, Response } from 'express';
import { PlayersService } from '../services/players.service';

const playersService = new PlayersService();

export class PlayersController {
  async getAll(req: Request, res: Response) {
    try {
      const players = await playersService.getAll();
      res.json({ success: true, data: players });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const id = req.params.id as string;
      const player = await playersService.getById(id);
      if (!player) return res.status(404).json({ success: false, error: 'Jogador não encontrado' });
      res.json({ success: true, data: player });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const player = await playersService.create(req.body);
      res.status(201).json({ success: true, data: player });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const id = req.params.id as string;
      const player = await playersService.update(id, req.body);
      res.json({ success: true, data: player });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const id = req.params.id as string;
      await playersService.delete(id);
      res.json({ success: true, message: 'Jogador removido com sucesso' });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  }
}