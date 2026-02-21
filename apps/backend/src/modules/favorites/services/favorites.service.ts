import prisma from '../../../config/database';

export class FavoritesService {
  // Lógica de "Toggle": Se já for favorito, remove. Se não for, adiciona.
  async toggleFavorite(userId: string, type: 'team' | 'player' | 'competition', id: string) {
    const whereClause: any = { userId };
    if (type === 'team') whereClause.teamId = id;
    if (type === 'player') whereClause.playerId = id;
    if (type === 'competition') whereClause.competitionId = id;

    const existing = await prisma.favorite.findFirst({ where: whereClause });

    if (existing) {
      await prisma.favorite.delete({ where: { id: existing.id } });
      return { favorited: false };
    } else {
      await prisma.favorite.create({ data: { userId, ... (type === 'team' ? { teamId: id } : type === 'player' ? { playerId: id } : { competitionId: id }) } });
      return { favorited: true };
    }
  }

  async getUserFavorites(userId: string) {
    return await prisma.favorite.findMany({
      where: { userId },
      select: { teamId: true, playerId: true, competitionId: true }
    });
  }
}