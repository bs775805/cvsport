import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';
import prisma from '../../config/database';

// Estendemos o tipo Request do Express para incluir o utilizador logado
export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

export const authenticate = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, error: 'Acesso negado. Token não fornecido.' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);

    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: { id: true, email: true, role: true }
    });

    if (!user) {
      return res.status(401).json({ success: false, error: 'Utilizador não encontrado.' });
    }

    // Colocamos os dados do utilizador dentro do pedido para as próximas funções usarem
    req.user = user;
    next(); // Passa para a próxima função (a porta abre)
  } catch (error) {
    return res.status(401).json({ success: false, error: 'Token inválido ou expirado.' });
  }
};