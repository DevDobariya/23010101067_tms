import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    // Swagger configurations.
    const swaggerConfig = new DocumentBuilder()
        .setTitle('Ticket Management System')
        .setDescription('API for Ticket Management System')
        .setVersion("1.0")
        .addBearerAuth({
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT',
            in: 'header'
        },
            'access-token'
        ).build();

    const documentFactory = () => SwaggerModule.createDocument(app, swaggerConfig);

    SwaggerModule.setup('docs', app, documentFactory, {
        swaggerOptions: {
            persistAuthorization: true
        }
    })

    // Enabling Validation pipeline
    app.useGlobalPipes(
        new ValidationPipe({
            whitelist: true,
            transform: true
        })
    )

    // Enabling CORS
    app.enableCors();

    await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
