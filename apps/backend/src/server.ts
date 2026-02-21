import http from 'http';
import { Server } from 'socket.io';
import app from './app';
import logger from './shared/utils/logger';
import { initializeSocket } from './config/socket';
import prisma from './config/database'; // Importar Prisma
import { sendPushNotification } from './modules/notifications/services/firebase/firebase.service'; // Importar



const PORT = process.env.PORT || 3001;

// Criamos um servidor HTTP que envolve a nossa app Express
const server = http.createServer(app);

// Inicializamos o Socket.io ligando-o ao servidor
const io = new Server(server, {
  cors: {
    origin: "*", // Em produção, isto deve ser limitado ao domínio do frontend
    methods: ["GET", "POST"]
  }
});

// Configuramos as regras de ligação que criámos no passo anterior
initializeSocket(io);

// Guardamos a instância do io no 'app' para podermos usar nos controllers mais tarde
app.set('io', io);

server.listen(PORT, () => {
  console.log(`🚀 Servidor CVsport com Tempo Real rodando em: http://localhost:${PORT}`);
  logger.info(`Servidor iniciado na porta ${PORT}`);
});