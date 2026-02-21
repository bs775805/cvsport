import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { registerSchema, loginSchema } from '../dtos/auth.dto';

const authService = new AuthService();

export class AuthController {
  async register(req: Request, res: Response) {
    try {
      // 1. Validar os dados que o utilizador enviou
      const validatedData = registerSchema.parse(req.body);
      
      // 2. Chamar o serviço para criar o utilizador
      const result = await authService.register(validatedData);
      
      // 3. Responder com sucesso
      res.status(201).json({ success: true, data: result });
    } catch (error: any) {
      // Se houver erro (ex: email já existe), responder com erro
      res.status(400).json({ 
        success: false, 
        error: error.message || 'Erro ao registar utilizador' 
      });
    }
  }

  async login(req: Request, res: Response) {
    try {
      const validatedData = loginSchema.parse(req.body);
      const result = await authService.login(validatedData);
      res.json({ success: true, data: result });
    } catch (error: any) {
      res.status(401).json({ 
        success: false, 
        error: error.message || 'Credenciais inválidas' 
      });
    }
  }
}