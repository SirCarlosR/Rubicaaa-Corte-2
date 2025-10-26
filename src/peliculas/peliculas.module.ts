import { Module } from '@nestjs/common';
import { PeliculasService } from './peliculas.service';
import { PeliculasController } from './peliculas.controller';

@Module({
  providers: [PeliculasService],
  controllers: [PeliculasController]
})
export class PeliculasModule {}
