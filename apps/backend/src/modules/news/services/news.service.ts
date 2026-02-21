import prisma from '../../../config/database';
import { CreateNewsDto } from '../dtos/news.dto';

export class NewsService {
  async getAll() {
    return await prisma.news.findMany({
      include: { author: { select: { name: true } } },
      orderBy: { createdAt: 'desc' }
    });
  }

  async getBySlug(slug: string) {
    return await prisma.news.findUnique({
      where: { slug },
      include: { author: { select: { name: true } } }
    });
  }

  async create(data: CreateNewsDto, authorId: string) {
    // Gerar um slug simples (ex: "Golo do Mindelense" -> "golo-do-mindelense")
    const slug = data.title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');

    return await prisma.news.create({
      data: {
        ...data,
        slug,
        authorId
      }
    });
  }

  async delete(id: string) {
    return await prisma.news.delete({ where: { id } });
  }
}