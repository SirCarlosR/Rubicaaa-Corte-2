import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PeliculasService {
  constructor(private prisma: PrismaService) {}

  agregar(data: any) {
    return this.prisma.peliculas.create({ data });
  }

  buscar() {
    return this.prisma.peliculas.findMany({
      include: { plataforma: true },
    });
  }

  findOne(id: number) {
    return this.prisma.peliculas.findUnique({
      where: { id },
      include: { plataforma: true },
    });
  }
}