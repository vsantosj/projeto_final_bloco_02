import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common/pipes/validation.pipe';

async function bootstrap() {

  try {

    const app = await NestFactory.create(AppModule);

    process.env.TZ = '-03:00';

    app.useGlobalPipes(new ValidationPipe());

    app.enableCors();

    await app.listen(process.env.PORT ?? 4000);

    console.log(`aplicação iniciada na porta ${process.env.PORT ?? 4000}`);
  } catch (error) {
    console.error('Erro ao iniciar aplicação', error);

    process.exit(1);
  }
}
bootstrap();
