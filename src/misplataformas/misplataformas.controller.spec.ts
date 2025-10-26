import { Test, TestingModule } from '@nestjs/testing';
import { MisplataformasController } from './misplataformas.controller';

describe('MisplataformasController', () => {
  let controller: MisplataformasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MisplataformasController],
    }).compile();

    controller = module.get<MisplataformasController>(MisplataformasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
