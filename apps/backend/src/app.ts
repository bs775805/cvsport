import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';
import multer from 'multer';
import prisma from './config/database';
import authRoutes from './modules/auth/auth.routes';
import regionRoutes from './modules/regions/regions.routes';
import competitionRoutes from './modules/competitions/competitions.routes';
import teamRoutes from './modules/teams/teams.routes';
import playerRoutes from './modules/players/players.routes';
import matchRoutes from './modules/matches/matches.routes';
import newsRoutes from './modules/news/news.routes';
import notificationRoutes from './modules/notifications/notifications.routes';
import searchRoutes from './modules/search/search.routes';
import favoriteRoutes from './modules/favorites/favorites.routes';
import standingRoutes from './modules/standings/standings.routes';
import { errorHandler } from './shared/middleware/errorHandler';

const app = express();

app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(cors());
app.use(express.json());

// CONFIGURAÇÃO DE UPLOAD
const storage = multer.diskStorage({
  destination: 'public/uploads/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// Rota de Upload de Imagens
app.post('/api/upload', upload.single('image'), (req: any, res) => {
  if (!req.file) return res.status(400).json({ error: 'Ficheiro não enviado' });
  res.json({ url: `http://localhost:3001/uploads/${req.file.filename}` });
});

// SERVIR IMAGENS PUBLICAMENTE
app.use('/uploads', express.static(path.join(__dirname, '../public/uploads')));

// --- ROTA QUE ESTAVA A DAR O ERRO 404 ---
app.post('/api/user/save-token', async (req: any, res) => {
  const { token, userId } = req.body;
  try {
    // Só grava se houver um utilizador logado
    if (userId && userId !== "undefined") {
      await prisma.user.update({
        where: { id: userId },
        data: { pushToken: token }
      });
      return res.json({ success: true, message: "Token salvo" });
    }
    res.json({ success: true, message: "Token ignorado (User não logado)" });
  } catch (error) {
    res.status(500).json({ success: false });
  }
});

// REGISTO DE TODAS AS ROTAS
app.use('/api/auth', authRoutes);
app.use('/api/regions', regionRoutes);
app.use('/api/competitions', competitionRoutes);
app.use('/api/teams', teamRoutes);
app.use('/api/players', playerRoutes);
app.use('/api/matches', matchRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/favorites', favoriteRoutes);
app.use('/api/standings', standingRoutes);

app.use(errorHandler);

export default app;