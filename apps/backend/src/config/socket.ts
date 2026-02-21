import { Server, Socket } from 'socket.io';
import logger from '../shared/utils/logger';

export const initializeSocket = (io: Server) => {
  io.on('connection', (socket: Socket) => {
    logger.info(`Novo utilizador ligado ao tempo real: ${socket.id}`);

    // Quando o utilizador abre a página de um jogo, ele entra na "sala" desse jogo
    socket.on('subscribe:match', (matchId: string) => {
      socket.join(`match:${matchId}`);
      logger.info(`Utilizador ${socket.id} seguiu o jogo: ${matchId}`);
    });

    // Quando o utilizador sai da página
    socket.on('unsubscribe:match', (matchId: string) => {
      socket.leave(`match:${matchId}`);
      logger.info(`Utilizador ${socket.id} parou de seguir o jogo: ${matchId}`);
    });

    socket.on('disconnect', () => {
      logger.info(`Utilizador desligado: ${socket.id}`);
    });
  });

  return io;
};

// Função auxiliar para enviar golos/atualizações para todos na sala do jogo
export const emitMatchUpdate = (io: Server, matchId: string, data: any) => {
  io.to(`match:${matchId}`).emit('match:update', data);
};