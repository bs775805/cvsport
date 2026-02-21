import { Response, NextFunction } from 'express';
import { AuthRequest } from './authenticate';

// Definição de quem pode fazer o quê (Baseado na Documentação Técnica)
const PERMISSIONS: Record<string, Record<string, string[]>> = {
  matches: {
    view: ['USER', 'JOURNALIST', 'DATA_ENTRY', 'MATCH_OFFICIAL', 'COMPETITION_ADMIN', 'REGIONAL_ADMIN', 'SUPER_ADMIN'],
    update_live_score: ['MATCH_OFFICIAL', 'COMPETITION_ADMIN', 'REGIONAL_ADMIN', 'SUPER_ADMIN'],
    delete: ['REGIONAL_ADMIN', 'SUPER_ADMIN'],
  },
  news: {
    create: ['JOURNALIST', 'SUPER_ADMIN'],
  }
};

export const authorize = (resource: string, action: string) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    const userRole = req.user?.role;

    if (!userRole) {
      return res.status(403).json({ success: false, error: 'Não tens permissão para esta ação.' });
    }

    const allowedRoles = PERMISSIONS[resource]?.[action];

    if (!allowedRoles || !allowedRoles.includes(userRole)) {
      return res.status(403).json({ success: false, error: 'Acesso proibido para o teu nível de utilizador.' });
    }

    next();
  };
};