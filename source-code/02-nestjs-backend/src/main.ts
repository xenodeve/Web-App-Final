import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable CORS for frontend communication
  app.enableCors({
    origin: ['http://localhost:3000', 'http://localhost:3001'],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });
  
  // Global validation pipe
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // Remove properties that are not in DTO
    forbidNonWhitelisted: true, // Throw error if unknown properties are provided
    transform: true, // Automatically transform payloads to DTO instances
  }));
  
  // Set global prefix for all routes
  app.setGlobalPrefix('api');
  
  const port = process.env.PORT || 3001;
  await app.listen(port);
  
  console.log('🚀 NestJS Application is running!');
  console.log(`📡 Server: http://localhost:${port}`);
  console.log(`📋 API Docs: http://localhost:${port}/api`);
  console.log('🔗 Available endpoints:');
  console.log('   GET    /api/users        - Get all users');
  console.log('   GET    /api/users/:id    - Get user by ID');
  console.log('   POST   /api/users        - Create new user');
  console.log('   PUT    /api/users/:id    - Update user');
  console.log('   DELETE /api/users/:id    - Delete user');
  console.log('   GET    /api/products     - Get all products');
  console.log('   POST   /api/products     - Create new product');
}

bootstrap();