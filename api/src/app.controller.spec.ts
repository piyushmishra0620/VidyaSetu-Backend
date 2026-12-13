import { ConfigService } from '@nestjs/config';
import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const configService = {
      getOrThrow: (key: string) => {
        const values: Record<string, string> = {
          'app.name': 'VidyaSetu API',
          'app.version': '1',
          nodeEnv: 'test',
        };
        return values[key];
      },
    };

    const moduleRef: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        AppService,
        { provide: ConfigService, useValue: configService },
      ],
    }).compile();

    appController = moduleRef.get(AppController);
  });

  it('returns application status', () => {
    const response = appController.getStatus();

    expect(response.status).toBe('ok');
    expect(response.name).toBe('VidyaSetu API');
  });
});
