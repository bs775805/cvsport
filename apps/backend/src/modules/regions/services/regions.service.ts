import prisma from '../../../config/database';

export class RegionsService {
  // Listar todas as regiões (ex: Santiago Sul, São Vicente...)
  async getAll() {
    return await prisma.region.findMany({
      orderBy: { name: 'asc' }
    });
  }

  // Buscar uma região específica pelo ID
  async getById(id: string) {
    return await prisma.region.findUnique({
      where: { id }
    });
  }
}