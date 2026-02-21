import { z } from 'zod';

export const createNewsSchema = z.object({
  title: z.string().min(5, "O título deve ter pelo menos 5 caracteres"),
  content: z.string().min(20, "O conteúdo deve ser mais detalhado"),
  imageUrl: z.string().url("Formato de imagem inválido").optional(),
});

export type CreateNewsDto = z.infer<typeof createNewsSchema>;