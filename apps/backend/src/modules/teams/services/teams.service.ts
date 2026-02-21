import prisma from '../../../config/database';

export class TeamsService {
  async getAll() {
    return await prisma.team.findMany({
      include: { region: true },
      orderBy: { name: 'asc' }
    });
  }

  async getById(id: string) {
    return await prisma.team.findUnique({
      where: { id },
      include: { 
        region: true, 
        players: { include: { player: true } } 
      }
    });
  }

  async create(data: any) {
    return await prisma.team.create({
      data: {
        name: data.name,
        regionId: data.regionId,
        stadium: data.stadium,
        city: data.city,
        foundedYear: data.foundedYear,
        logoUrl: data.logoUrl
      }
    });
  }

  async update(id: string, data: any) {
    return await prisma.team.update({
      where: { id },
      data: {
        name: data.name,
        regionId: data.regionId,
        stadium: data.stadium,
        city: data.city,
        foundedYear: data.foundedYear,
        logoUrl: data.logoUrl
      }
    });
  }

  async delete(id: string) {
    // 1. Limpeza de dependências para evitar erro 400/Integridade
    await prisma.standing.deleteMany({ where: { teamId: id } });
    await prisma.teamPlayer.deleteMany({ where: { teamId: id } });
    await prisma.favorite.deleteMany({ where: { teamId: id } });
    
    // Apaga jogos onde a equipa participa
    await prisma.match.deleteMany({
      where: { OR: [{ homeTeamId: id }, { awayTeamId: id }] }
    });

    // 2. Apagar a equipa finalmente
    return await prisma.team.delete({
      where: { id }
    });
  }
}