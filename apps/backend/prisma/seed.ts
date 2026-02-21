import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  console.log('Iniciando limpeza e seed da base de dados...');

  // 1. Regiões
  const regions = [
    { name: 'Santiago Sul', code: 'SASU', island: 'Santiago' },
    { name: 'Santiago Norte', code: 'SANO', island: 'Santiago' },
    { name: 'São Vicente', code: 'SAVI', island: 'São Vicente' },
    { name: 'Santo Antão Norte', code: 'SANO2', island: 'Santo Antão' },
    { name: 'Santo Antão Sul', code: 'SASU2', island: 'Santo Antão' },
    { name: 'Fogo', code: 'FOGO', island: 'Fogo' },
    { name: 'Maio', code: 'MAIO', island: 'Maio' },
    { name: 'Sal', code: 'SAL', island: 'Sal' },
    { name: 'Boa Vista', code: 'BOAV', island: 'Boa Vista' },
    { name: 'São Nicolau', code: 'SNIC', island: 'São Nicolau' },
    { name: 'Brava', code: 'BRAV', island: 'Brava' },
  ];

  for (const r of regions) {
    await prisma.region.upsert({
      where: { name: r.name },
      update: {},
      create: r,
    });
  }

  const santiagoSul = await prisma.region.findUnique({ where: { code: 'SASU' } });
  const saoVicente = await prisma.region.findUnique({ where: { code: 'SAVI' } });

  if (!santiagoSul || !saoVicente) return;

  // 2. Competição
  const comp = await prisma.competition.upsert({
    where: { name_season: { name: 'Campeonato Nacional', season: 2025 } },
    update: {},
    create: {
      name: 'Campeonato Nacional',
      type: 'league',
      category: 'senior',
      season: 2025,
      regionId: santiagoSul.id,
    },
  });

  // 3. Equipas
  const mindelense = await prisma.team.upsert({
    where: { name: 'CS Mindelense' },
    update: {},
    create: {
      name: 'CS Mindelense',
      stadium: 'Estádio Adérito Sena',
      regionId: saoVicente.id,
    },
  });

  const sporting = await prisma.team.upsert({
    where: { name: 'Sporting da Praia' },
    update: {},
    create: {
      name: 'Sporting da Praia',
      regionId: santiagoSul.id,
      stadium: 'Estádio da Várzea',
    },
  });

  const academica = await prisma.team.upsert({
    where: { name: 'Académica do Mindelo' },
    update: {},
    create: {
      name: 'Académica do Mindelo',
      regionId: saoVicente.id,
      stadium: 'Estádio Adérito Sena',
    },
  });

  // 4. Limpar e criar Classificações (Standings)
  // Para evitar duplicados no seed, limpamos a tabela de pontos antes
  await prisma.standing.deleteMany({ where: { competitionId: comp.id } });

  await prisma.standing.createMany({
    data: [
      {
        competitionId: comp.id,
        teamId: mindelense.id,
        points: 23,
        played: 10,
        won: 7,
        drawn: 2,
        lost: 1,
        goalsFor: 21,
        goalsAgainst: 8,
        position: 1
      },
      {
        competitionId: comp.id,
        teamId: sporting.id,
        points: 21,
        played: 10,
        won: 6,
        drawn: 3,
        lost: 1,
        goalsFor: 18,
        goalsAgainst: 10,
        position: 2
      }
    ]
  });

  // 5. Jogo LIVE
  const matchExists = await prisma.match.findFirst({
    where: { homeTeamId: mindelense.id, awayTeamId: academica.id }
  });

  if (!matchExists) {
    await prisma.match.create({
      data: {
        competitionId: comp.id,
        homeTeamId: mindelense.id,
        awayTeamId: academica.id,
        matchDate: new Date(),
        status: 'LIVE',
        homeScore: 2,
        awayScore: 1,
        liveMinute: 87
      }
    });
  }

  console.log('Seed atualizado: Equipas e Tabela prontas!');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });