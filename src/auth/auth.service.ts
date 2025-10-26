import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, private jwtService: JwtService) {}

  async registro(data: { nombre: string; email: string; password: string }) {
    const hashed = await bcrypt.hash(data.password, 10);
    return this.prisma.usuarios.create({
      data: {
        nombre: data.nombre,
        email: data.email,
        password: hashed,
      },
    });
  }

  async login(email: string, password: string) {
    const user = await this.prisma.usuarios.findUnique({ where: { email } });
    if (!user) throw new UnauthorizedException('Usuario no encontrado');

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw new UnauthorizedException('Contraseña incorrecta');

    const token = await this.jwtService.signAsync({ sub: user.id, email: user.email });
    return { access_token: token };
  }
}