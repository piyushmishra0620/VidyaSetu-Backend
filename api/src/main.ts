import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import {
  ValidationPipe,
  VersioningType,
} from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { AppModule } from './app.module';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  const configService = app.get(ConfigService);

  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: configService.getOrThrow<string>('app.version'),
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: false,
      },
    }),
  );

  app.use(helmet());

  const corsOrigins = configService.getOrThrow<string[]>('cors.origins');
  const environment = configService.getOrThrow<string>('nodeEnv');

  if (environment === 'production' && corsOrigins.length === 0) {
    throw new Error('CORS_ORIGINS must be configured in production');
  }

  app.enableCors({
    origin:
      corsOrigins.length === 0
        ? false
        : environment === 'production'
          ? corsOrigins
          : corsOrigins,
    credentials: false,
    methods: ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  });

  const swaggerEnabled = configService.getOrThrow<boolean>('swagger.enabled');
  if (swaggerEnabled) {
    const swaggerPath = configService.getOrThrow<string>('swagger.path');
    const documentConfig = new DocumentBuilder()
      .setTitle(configService.getOrThrow<string>('app.name'))
      .setDescription('VidyaSetu backend API documentation')
      .setVersion(configService.getOrThrow<string>('app.version'))
      .addBearerAuth()
      .build();
    const document = SwaggerModule.createDocument(app, documentConfig);
    SwaggerModule.setup(swaggerPath, app, document);
  }

  app.enableShutdownHooks();

  const port = configService.getOrThrow<number>('app.port');
  await app.listen(port);
}

void bootstrap();