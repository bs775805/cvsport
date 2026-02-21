import prisma from '../../../config/database';

export class MatchesService {
  // Listar jogos (com filtros opcionais de data ou estado)
  async getAll(status?: any, date?: string) {
    return await prisma.match.findMany({
      where: {
        status: status || undefined,
        matchDate: date ? {
          gte: new Date(date),
          lt: new Date(new Date(date).setDate(new Date(date).getDate() + 1))
        } : undefined,
      },
      include: {
        homeTeam: true,
        awayTeam: true,
        competition: true
      },
      orderBy: { matchDate: 'asc' }
    });
  }

  // Detalhes de um jogo com todos os eventos (golos, cartões)
  async getById(id: string) {
    return await prisma.match.findUnique({
      where: { id },
      include: {
        homeTeam: true,
        awayTeam: true,
        competition: true,
        events: {
          include: { player: true },
          orderBy: { minute: 'asc' }
        }
      }
    });
  }
}