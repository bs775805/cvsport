import prisma from '../../../config/database';

export class PlayersService {
  async getAll() {
    return await prisma.player.findMany({
      include: { teams: { include: { team: true } } },
      orderBy: { firstName: 'asc' }
    });
  }

  async getById(id: string) {
    return await prisma.player.findUnique({
      where: { id },
      include: { teams: { include: { team: true } } }
    });
  }

  async create(data: any) {
    const { teamId, season, ...playerData } = data;
    
    // 1. Cria o Jogador
    const player = await prisma.player.create({
      data: {
        ...playerData,
        birthDate: new Date(playerData.birthDate)
      }
    });

    // 2. Se foi selecionada uma equipa, cria a ligação
    if (teamId) {
      await prisma.teamPlayer.create({
        data: {
          playerId: player.id,
          teamId: teamId,
          season: season ? Number(season) : new Date().getFullYear()
        }
      });
    }

    return player;
  }

  async update(id: string, data: any) {
    return await prisma.player.update({
      where: { id },
      data: {
        ...data,
        birthDate: data.birthDate ? new Date(data.birthDate) : undefined
      }
    });
  }

  async delete(id: string) {
    // Limpa dependências
    await prisma.teamPlayer.deleteMany({ where: { playerId: id } });
    await prisma.favorite.deleteMany({ where: { playerId: id } });
    await prisma.matchEvent.deleteMany({ where: { playerId: id } });
    
    return await prisma.player.delete({ where: { id } });
  }
}