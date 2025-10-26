import { Test, TestingModule } from '@nestjs/testing';
import { PlataformasController } from './plataformas.controller';

describe('PlataformasController', () => {
  let controller: PlataformasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PlataformasController],
    }).compile();

    controller = module.get<PlataformasController>(PlataformasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
