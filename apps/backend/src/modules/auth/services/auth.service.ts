import bcrypt from 'bcrypt';
import prisma from '../../../config/database';
import { generateToken } from '../../../shared/utils/jwt';
import { RegisterDto, LoginDto } from '../dtos/auth.dto';

export class AuthService {
  async register(data: RegisterDto) {
    // 1. Verificar se o email já existe
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existingUser) {
      throw new Error('Este email já está registado');
    }

    // 2. Triturar (hash) a senha
    const hashedPassword = await bcrypt.hash(data.password, 12);

    // 3. Criar o utilizador na Base de Dados
    const user = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashedPassword,
        role: 'USER', // Nível básico por defeito
      },
    });

    // 4. Gerar o token de acesso
    const token = generateToken({ id: user.id, email: user.email, role: user.role });

    return {
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
      token,
    };
  }

  async login(data: LoginDto) {
    // 1. Procurar o utilizador
    const user = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (!user) {
      throw new Error('Credenciais inválidas');
    }

    // 2. Comparar a senha digitada com a triturada
    const isPasswordValid = await bcrypt.compare(data.password, user.password);

    if (!isPasswordValid) {
      throw new Error('Credenciais inválidas');
    }

    // 3. Gerar token
    const token = generateToken({ id: user.id, email: user.email, role: user.role });

    return {
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
      token,
    };
  }
}