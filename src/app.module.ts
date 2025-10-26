import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { PeliculasModule } from './peliculas/peliculas.module';
import { PlataformasModule } from './plataformas/plataformas.module';
import { MisplataformasModule } from './misplataformas/misplataformas.module';

@Module({
  imports: [PrismaModule, AuthModule, PeliculasModule, PlataformasModule, MisplataformasModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
