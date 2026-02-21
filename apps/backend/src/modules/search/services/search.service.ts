import prisma from '../../../config/database';

export class SearchService {
  async globalSearch(query: string, category?: string) {
    if (!query || query.length < 2) return { teams: [], players: [], competitions: [] };

    // Mapeamento das categorias da Sidebar para as tabelas da BD
    const isAll = !category || category === "equipas, jogadores...";
    const isTeam = isAll || category === "Equipas";
    const isPlayer = isAll || category === "Jogadores";
    const isComp = isAll || category === "Competições";

    const [teams, players, competitions] = await Promise.all([
      isTeam ? prisma.team.findMany({
        where: { name: { contains: query, mode: 'insensitive' } },
        take: 5,
        select: { id: true, name: true }
      }) : [],
      
      isPlayer ? prisma.player.findMany({
        where: {
          OR: [
            { firstName: { contains: query, mode: 'insensitive' } },
            { lastName: { contains: query, mode: 'insensitive' } }
          ]
        },
        take: 5,
        select: { id: true, firstName: true, lastName: true, position: true }
      }) : [],

      isComp ? prisma.competition.findMany({
        where: { name: { contains: query, mode: 'insensitive' } },
        take: 5,
        select: { id: true, name: true, season: true }
      }) : []
    ]);

    return { teams, players, competitions };
  }
}