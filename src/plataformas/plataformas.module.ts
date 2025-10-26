import { Module } from '@nestjs/common';
import { PlataformasService } from './plataformas.service';
import { PlataformasController } from './plataformas.controller';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  controllers: [PlataformasController],
  providers: [PlataformasService, PrismaService],
})
export class PlataformasModule {}