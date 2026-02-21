import prisma from '../../../config/database';

export class StandingsService {
  async getByCompetition(competitionId: string) {
    return await prisma.standing.findMany({
      where: { competitionId },
      include: { team: true },
      orderBy: [
        { points: 'desc' },
        { won: 'desc' },
        { goalsFor: 'desc' }
      ]
    });
  }
}