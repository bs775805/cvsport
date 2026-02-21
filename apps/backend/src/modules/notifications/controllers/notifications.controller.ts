import { Response } from 'express';
import { NotificationsService } from '../services/notifications.service';
import { AuthRequest } from '../../../shared/middleware/authenticate';

const notificationsService = new NotificationsService();

export class NotificationsController {
  async getMyNotifications(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.id as string;
      const notifications = await notificationsService.getByUser(userId);
      res.json({ success: true, data: notifications });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async markRead(req: AuthRequest, res: Response) {
    try {
      const id = req.params.id as string;
      await notificationsService.markAsRead(id);
      res.json({ success: true, message: 'Notificação lida' });
    } catch (error: any) {
      res.status(400).json({ success: false, error: error.message });
    }
  }
}