import prisma from '../../../config/database';

export class CompetitionsService {
  // Listar competições (pode filtrar por região)
  async getAll(regionId?: string) {
    return await prisma.competition.findMany({
      where: regionId ? { regionId } : {},
      include: { region: true }, // Traz os dados da região junto
      orderBy: { name: 'asc' }
    });
  }

  async getById(id: string) {
    return await prisma.competition.findUnique({
      where: { id },
      include: { region: true }
    });
  }

  // Criar competição (Para o Admin)
  async create(data: { name: string, type: string, category: string, season: number, regionId: string }) {
    return await prisma.competition.create({
      data
    });
  }
}