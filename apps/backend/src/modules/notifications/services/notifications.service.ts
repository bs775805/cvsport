import prisma from '../../../config/database';
import { sendPushNotification } from './firebase/firebase.service';

export class NotificationsService {
  async getByUser(userId: string) {
    return await prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 20
    });
  }

  async markAsRead(id: string) {
    return await prisma.notification.update({
      where: { id },
      data: { isRead: true }
    });
  }

  // Alterado: Agora envia Push Notification se o utilizador tiver token
  async create(userId: string, message: string) {
    const notification = await prisma.notification.create({
      data: { userId, message }
    });

    // Tenta enviar Push Notification (se o utilizador tiver token guardado)
    const user = await prisma.user.findUnique({ where: { id: userId }, select: { pushToken: true } });
    if (user && user.pushToken) {
      try {
        await sendPushNotification(user.pushToken, 'CVsport', message);
      } catch (error) {
        console.error(`Falha ao enviar Push para ${userId}:`, error);
      }
    }
    return notification;
  }
}