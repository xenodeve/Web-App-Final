# NestJS Backend Example

## โครงสร้างโปรเจ็กต์ NestJS

```
src/
├── app.module.ts          # Root module
├── main.ts               # Entry point
├── users/
│   ├── users.controller.ts   # Handle HTTP requests
│   ├── users.service.ts      # Business logic
│   ├── users.module.ts       # Feature module
│   └── dto/
│       ├── create-user.dto.ts
│       └── update-user.dto.ts
└── common/
    ├── guards/
    ├── interceptors/
    └── decorators/
```

## แผนผังการทำงาน NestJS

```
Client Request
      ↓
   Controller (Handle HTTP)
      ↓
   Service (Business Logic)
      ↓
   Database/Repository
      ↓
   Response Back to Client
```

## 1. Main Entry Point (main.ts)

```typescript
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable CORS
  app.enableCors();
  
  // Set global prefix
  app.setGlobalPrefix('api');
  
  await app.listen(3000);
  console.log('Server is running on http://localhost:3000');
}

bootstrap();
```

## 2. Root Module (app.module.ts)

```typescript
import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { ProductsModule } from './products/products.module';

@Module({
  imports: [
    UsersModule,
    ProductsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
```

## 3. Feature Module (users.module.ts)

```typescript
import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

@Module({
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService], // Export for use in other modules
})
export class UsersModule {}
```

## 4. DTO (Data Transfer Object)

```typescript
// create-user.dto.ts
import { IsString, IsEmail, MinLength, IsOptional } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @MinLength(2)
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsOptional()
  @IsString()
  phone?: string;
}

// update-user.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';

export class UpdateUserDto extends PartialType(CreateUserDto) {}
```

## 5. Controller (users.controller.ts)

```typescript
import { 
  Controller, 
  Get, 
  Post, 
  Put, 
  Delete, 
  Body, 
  Param, 
  Query,
  HttpStatus,
  HttpException
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users') // Route: /api/users
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // GET /api/users
  @Get()
  findAll(@Query('page') page: string = '1', @Query('limit') limit: string = '10') {
    const pageNumber = parseInt(page);
    const limitNumber = parseInt(limit);
    return this.usersService.findAll(pageNumber, limitNumber);
  }

  // GET /api/users/:id
  @Get(':id')
  async findOne(@Param('id') id: string) {
    const user = await this.usersService.findOne(+id);
    if (!user) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }
    return user;
  }

  // POST /api/users
  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  // PUT /api/users/:id
  @Put(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(+id, updateUserDto);
  }

  // DELETE /api/users/:id
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }

  // GET /api/users/search?name=john
  @Get('search')
  search(@Query('name') name: string) {
    return this.usersService.searchByName(name);
  }
}
```

## 6. Service (users.service.ts)

```typescript
import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  phone?: string;
  createdAt: Date;
}

@Injectable()
export class UsersService {
  private users: User[] = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      password: 'hashedPassword',
      phone: '0812345678',
      createdAt: new Date(),
    },
  ];
  private nextId = 2;

  findAll(page: number = 1, limit: number = 10) {
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    
    return {
      data: this.users.slice(startIndex, endIndex),
      total: this.users.length,
      page,
      limit,
      totalPages: Math.ceil(this.users.length / limit),
    };
  }

  findOne(id: number): User | undefined {
    return this.users.find(user => user.id === id);
  }

  create(createUserDto: CreateUserDto): User {
    const newUser: User = {
      id: this.nextId++,
      ...createUserDto,
      createdAt: new Date(),
    };
    
    this.users.push(newUser);
    return newUser;
  }

  update(id: number, updateUserDto: UpdateUserDto): User {
    const userIndex = this.users.findIndex(user => user.id === id);
    
    if (userIndex === -1) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    this.users[userIndex] = {
      ...this.users[userIndex],
      ...updateUserDto,
    };

    return this.users[userIndex];
  }

  remove(id: number): { message: string } {
    const userIndex = this.users.findIndex(user => user.id === id);
    
    if (userIndex === -1) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    this.users.splice(userIndex, 1);
    return { message: `User with ID ${id} has been deleted` };
  }

  searchByName(name: string): User[] {
    return this.users.filter(user => 
      user.name.toLowerCase().includes(name.toLowerCase())
    );
  }
}
```

## 7. การใช้งาน Middleware และ Guards

```typescript
// auth.guard.ts
import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = request.headers.authorization;
    
    // Validate token logic here
    return token === 'Bearer valid-token';
  }
}

// ใช้งาน Guard ใน Controller
import { UseGuards } from '@nestjs/common';

@Controller('users')
@UseGuards(AuthGuard) // Apply to all routes in controller
export class UsersController {
  // ... controller methods
}
```

## 8. Package.json Scripts

```json
{
  "scripts": {
    "build": "nest build",
    "format": "prettier --write \"src/**/*.ts\" \"test/**/*.ts\"",
    "start": "nest start",
    "start:dev": "nest start --watch",
    "start:debug": "nest start --debug --watch",
    "start:prod": "node dist/main",
    "lint": "eslint \"{src,apps,libs,test}/**/*.ts\" --fix",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:cov": "jest --coverage"
  }
}
```

## คำสั่งที่ใช้บ่อย

```bash
# สร้างโปรเจ็กต์ใหม่
npm i -g @nestjs/cli
nest new project-name

# สร้าง module, controller, service
nest generate module users
nest generate controller users
nest generate service users

# รันโปรเจ็กต์
npm run start:dev

# Build production
npm run build
npm run start:prod
```

## HTTP Status Codes ที่ควรรู้

- **200 OK**: Request สำเร็จ
- **201 Created**: สร้างข้อมูลสำเร็จ
- **400 Bad Request**: ข้อมูล request ไม่ถูกต้อง
- **401 Unauthorized**: ไม่มีสิทธิ์เข้าถึง
- **404 Not Found**: ไม่พบข้อมูล
- **500 Internal Server Error**: เกิดข้อผิดพลาดในระบบ