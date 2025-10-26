import { Body, Controller, Get, Param, Post} from '@nestjs/common';
import { PeliculasService } from './peliculas.service';

@Controller('peliculas')
export class PeliculasController {
  constructor(private peliculasService: PeliculasService) {}

  @Post()
  agrgar(@Body() data: any) {
    return this.peliculasService.agregar(data);
  }

  @Get()
  Buscar() {
    return this.peliculasService.buscar();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.peliculasService.findOne(Number(id));
  }
}