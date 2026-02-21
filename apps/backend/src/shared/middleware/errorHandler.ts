import { Request, Response, NextFunction } from 'express';
import logger from '../utils/logger';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  logger.error('Erro no Servidor:', { message: err.message, stack: err.stack });

  // Se for erro do Prisma (Base de Dados)
  if (err.code === 'P2002') {
    return res.status(409).json({ success: false, error: 'Já existe um registo com estes dados.' });
  }

  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Ocorreu um erro interno no servidor.'
  });
};