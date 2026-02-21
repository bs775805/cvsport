import { Response } from 'express';
import { NewsService } from '../services/news.service';
import { AuthRequest } from '../../../shared/middleware/authenticate';
import { createNewsSchema } from '../dtos/news.dto';

const newsService = new NewsService();

export class NewsController {
  async getAll(req: any, res: Response) {
    try {
      const news = await newsService.getAll();
      res.json({ success: true, data: news });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async getBySlug(req: any, res: Response) {
    try {
      const slug = req.params.slug as string;
      const news = await newsService.getBySlug(slug);
      if (!news) return res.status(404).json({ success: false, error: 'Notícia não encontrada' });
      res.json({ success: true, data: news });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async create(req: AuthRequest, res: Response) {
    try {
      const validatedData = createNewsSchema.parse(req.body);
      const authorId = req.user?.id as string; // Garantimos que o ID é string

      if (!authorId) throw new Error("Autor não identificado");

      const news = await newsService.create(validatedData, authorId);
      res.status(201).json({ success: true, data: news });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  }

  async delete(req: AuthRequest, res: Response) {
    try {
      const id = req.params.id as string; // CORREÇÃO AQUI: Garantimos que o ID é string
      await newsService.delete(id);
      res.json({ success: true, message: 'Notícia apagada' });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  }
}


