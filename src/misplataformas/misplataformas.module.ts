import { Module } from '@nestjs/common';
import { MisplataformasService } from './misplataformas.service';
import { MisplataformasController } from './misplataformas.controller';

@Module({
  providers: [MisplataformasService],
  controllers: [MisplataformasController]
})
export class MisplataformasModule {}
