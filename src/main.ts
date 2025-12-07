import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const logger = new Logger('BMQA-App');

  const app = await NestFactory.create(AppModule);
  app.enableCors();
  app.setGlobalPrefix('/api/v1');

  const config = app.get(ConfigService);

  const swaggerConfig = new DocumentBuilder()
    .setTitle('HOPE API')
    .setDescription('The Hope API documentation')
    .setVersion('1.0')
    .addBearerAuth() // Optional: If your API uses Bearer Auth
    .build();
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('docs', app, document); // Set 'docs' as the Swagger endpoint

  //await app.listen(process.env.PORT ?? 3000);
  const port = config.get('PORT', 3325);

  await app.listen(port, async () => {
    const appBaseUrl = await app.getUrl();

    logger.log(
      `Application is running on: ${appBaseUrl} and Swagger UI is on: ${appBaseUrl}/docs`,
    );
  });
}
bootstrap();
