import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PlataformasService {
  constructor(private prisma: PrismaService) {}

  async listar() {
    return this.prisma.plataformas.findMany({
      include: { Peliculas: true },
    });
  }

  async obtenerPorId(id: number) {
    return this.prisma.plataformas.findUnique({
      where: { id },
      include: { Peliculas: true },
    });
  }
}