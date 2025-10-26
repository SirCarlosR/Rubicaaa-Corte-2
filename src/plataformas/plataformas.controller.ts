import { Controller, Get, Param } from '@nestjs/common';
import { PlataformasService } from './plataformas.service';

@Controller('plataformas')
export class PlataformasController {
  constructor(private readonly plataformasService: PlataformasService) {}

  @Get()
  listar() {
    return this.plataformasService.listar();
  }

  @Get(':id')
  obtener(@Param('id') id: string) {
    return this.plataformasService.obtenerPorId(Number(id));
  }
}