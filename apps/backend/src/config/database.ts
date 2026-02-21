import { PrismaClient } from '@prisma/client';

// Este ficheiro cria uma única instância da base de dados para todo o projeto
const prisma = new PrismaClient();

export default prisma;