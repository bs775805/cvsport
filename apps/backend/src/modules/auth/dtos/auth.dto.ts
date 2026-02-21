import { z } from 'zod';

// Regras para o Registo de novos utilizadores
export const registerSchema = z.object({
  name: z.string().min(2, "O nome deve ter pelo menos 2 caracteres"),
  email: z.string().email("Formato de email inválido"),
  password: z.string().min(8, "A senha deve ter pelo menos 8 caracteres"),
});

// Regras para o Login
export const loginSchema = z.object({
  email: z.string().email("Formato de email inválido"),
  password: z.string().min(1, "Senha é obrigatória"),
});

// Tipos automáticos (para o TypeScript não reclamar)
export type RegisterDto = z.infer<typeof registerSchema>;
export type LoginDto = z.infer<typeof loginSchema>;