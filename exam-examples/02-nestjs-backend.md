# NestJS Backend TypeScript/TSX Example with Comments

## 📁 โครงสร้างโปรเจ็กต์ NestJS

```
nestjs-typescript-backend/
├── src/
│   ├── main.ts                     # 🚀 Entry point ของแอปพลิเคชัน
│   ├── app.module.ts               # 📦 Root module - จุดเริ่มต้นของแอป
│   │
│   ├── users/                      # 👥 Users feature module
│   │   ├── users.module.ts         # 📦 Users module configuration
│   │   ├── users.controller.ts     # 🎛️ HTTP request handlers
│   │   ├── users.service.ts        # 💼 Business logic layer
│   │   ├── entities/
│   │   │   └── user.entity.ts      # 🗃️ Database entity definition
│   │   └── dto/
│   │       ├── create-user.dto.ts  # 📝 Data validation for creating users
│   │       └── update-user.dto.ts  # 📝 Data validation for updating users
│   │
│   ├── auth/                       # 🔐 Authentication module
│   │   ├── auth.module.ts
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   └── guards/
│   │       └── jwt-auth.guard.ts   # 🛡️ JWT authentication guard
│   │
│   ├── products/                   # 🛍️ Products feature module
│   │   ├── products.module.ts
│   │   ├── products.controller.ts
│   │   └── products.service.ts
│   │
│   └── common/                     # 🔧 Shared utilities
│       ├── interfaces/
│       │   └── api-response.interface.ts  # 📋 Standard response format
│       ├── guards/
│       ├── interceptors/
│       └── decorators/
│
├── test/                          # 🧪 Test files
├── dist/                          # 📦 Compiled JavaScript files
├── node_modules/                  # 📚 Dependencies
├── .env                          # 🔒 Environment variables
├── package.json                  # 📄 Project configuration
├── tsconfig.json                 # ⚙️ TypeScript configuration
└── nest-cli.json                 # 🏗️ NestJS CLI configuration
```

## 🗺️ แผนที่การทำงาน NestJS Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        🌐 Client Request                        │
│                    (Browser/Mobile/API)                        │
└─────────────────────────┬───────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                     🚪 NestJS Gateway                          │
│              • CORS Configuration                              │
│              • Global Prefix (/api)                            │
│              • Global Validation Pipes                         │
└─────────────────────────┬───────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                    🛡️ Guards Layer                             │
│              • JWT Authentication                              │
│              • Role-based Authorization                         │
│              • Rate Limiting                                    │
└─────────────────────────┬───────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                   🎛️ Controllers Layer                         │
│              • HTTP Request Handling                           │
│              • Route Definition                                │
│              • Request/Response Mapping                        │
│              • Data Validation (DTOs)                          │
└─────────────────────────┬───────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                   💼 Services Layer                            │
│              • Business Logic                                  │
│              • Data Processing                                 │
│              • External API Calls                              │
│              • Complex Calculations                            │
└─────────────────────────┬───────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                   🗃️ Repository Layer                          │
│              • Database Operations                             │
│              • Data Persistence                                │
│              • Query Building                                  │
│              • Transaction Management                          │
└─────────────────────────┬───────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                     💾 Database                               │
│              • PostgreSQL/MySQL/MongoDB                        │
│              • Data Storage                                    │
│              • Relationships                                   │
└─────────────────────────────────────────────────────────────────┘
```

## 🔄 Request/Response Flow Diagram

```
📱 Client                🎛️ Controller        💼 Service          🗃️ Repository      💾 Database
   │                        │                   │                   │                │
   │ 1. HTTP Request        │                   │                   │                │
   ├───────────────────────►│                   │                   │                │
   │                        │ 2. Validate DTO   │                   │                │
   │                        │    & Call Service │                   │                │
   │                        ├──────────────────►│                   │                │
   │                        │                   │ 3. Business Logic │                │
   │                        │                   │    & Call Repo    │                │
   │                        │                   ├──────────────────►│                │
   │                        │                   │                   │ 4. SQL Query   │
   │                        │                   │                   ├───────────────►│
   │                        │                   │                   │ 5. Data Result │
   │                        │                   │                   │◄───────────────┤
   │                        │                   │ 6. Processed Data │                │
   │                        │                   │◄──────────────────┤                │
   │                        │ 7. Formatted      │                   │                │
   │                        │    Response       │                   │                │
   │                        │◄──────────────────┤                   │                │
   │ 8. JSON Response       │                   │                   │                │
   │◄───────────────────────┤                   │                   │                │
   │                        │                   │                   │                │
```

## 🏗️ Module Dependencies Graph

```
                    ┌─────────────────┐
                    │   🏠 AppModule   │
                    │   (Root Module) │
                    └─────────┬───────┘
                              │ imports
                    ┌─────────▼───────┐
                    │ 📦 ConfigModule │
                    │   (.env vars)   │
                    └─────────────────┘
                              │
              ┌───────────────┼───────────────┐
              │               │               │
    ┌─────────▼───────┐ ┌─────▼─────┐ ┌───────▼────────┐
    │ 👥 UsersModule  │ │🔐AuthModule│ │🛍️ProductsModule│
    └─────────┬───────┘ └─────┬─────┘ └───────┬────────┘
              │               │               │
    ┌─────────▼───────┐ ┌─────▼─────┐ ┌───────▼────────┐
    │ 🎛️ Controller   │ │🎛️Controller│ │🎛️ Controller   │
    │ 💼 Service      │ │💼 Service  │ │💼 Service      │
    │ 🗃️ Repository   │ │🛡️ Guards   │ │🗃️ Repository   │
    └─────────────────┘ └───────────┘ └────────────────┘
```

## 📊 Data Flow Architecture

```
┌──────────────────────────────────────────────────────────────────────┐
│                          🎯 NestJS Layers                            │
├──────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  📥 Request    ┌─────────────┐  ✅ Validation  ┌──────────────┐     │
│     ──────────►│ Controllers │─────────────────►│    DTOs      │     │
│                └─────────────┘                  └──────────────┘     │
│                       │                                │             │
│                       ▼                                │             │
│                ┌─────────────┐  🔍 Business     ┌──────▼──────┐     │
│                │  Services   │◄─────────────────┤ Validation  │     │
│                └─────────────┘    Logic         └─────────────┘     │
│                       │                                             │
│                       ▼                                             │
│                ┌─────────────┐  🗃️ Data        ┌──────────────┐     │
│                │ Repositories│◄─────────────────┤   Entities   │     │
│                └─────────────┘   Mapping        └──────────────┘     │
│                       │                                             │
│                       ▼                                             │
│  📤 Response   ┌─────────────┐  💾 Database     ┌──────────────┐     │
│     ◄──────────┤   Database  │◄─────────────────┤ TypeORM/SQL  │     │
│                └─────────────┘   Operations     └──────────────┘     │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘
```

## 1. Main Entry Point (main.ts)

```typescript
// นำเข้า NestFactory สำหรับสร้าง NestJS application
import { NestFactory } from '@nestjs/core';
// นำเข้า AppModule ซึ่งเป็น root module ของแอปพลิเคชัน
import { AppModule } from './app.module';
// นำเข้า ValidationPipe สำหรับการ validate ข้อมูล
import { ValidationPipe } from '@nestjs/common';

// ฟังก์ชัน bootstrap เป็น async function สำหรับเริ่มต้น server
async function bootstrap(): Promise<void> {
  // สร้าง NestJS application instance จาก AppModule
  const app = await NestFactory.create(AppModule);
  
  // เปิดใช้งาน CORS เพื่อให้ frontend สามารถเรียกใช้ API ได้
  app.enableCors({
    origin: 'http://localhost:3000', // กำหนด domain ที่อนุญาตให้เข้าถึง
    credentials: true, // อนุญาตให้ส่ง cookies หรือ credentials
  });
  
  // ตั้ง global prefix สำหรับ API routes ทั้งหมด
  app.setGlobalPrefix('api');
  
  // ใช้ ValidationPipe ทั่วทั้งแอป สำหรับ validate DTO
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // กรอง properties ที่ไม่ได้กำหนดใน DTO
    forbidNonWhitelisted: true, // ส่ง error หากมี properties ที่ไม่ได้อนุญาต
    transform: true, // แปลงชนิดข้อมูลอัตโนมัติ
  }));
  
  // เริ่ม server ที่ port 3001
  await app.listen(3001);
  // แสดงข้อความแจ้งว่า server พร้อมใช้งาน
  console.log('🚀 Server is running on http://localhost:3001');
}

// เรียกใช้ฟังก์ชัน bootstrap เพื่อเริ่มต้น application
bootstrap();
```

## 2. Root Module (app.module.ts)

```typescript
// นำเข้า Module decorator สำหรับกำหนด NestJS module
import { Module } from '@nestjs/common';
// นำเข้า feature modules ต่างๆ
import { UsersModule } from './users/users.module';
import { ProductsModule } from './products/products.module';
import { AuthModule } from './auth/auth.module';
// นำเข้า ConfigModule สำหรับจัดการ environment variables
import { ConfigModule } from '@nestjs/config';

// กำหนด AppModule เป็น root module ของ application
@Module({
  imports: [
    // เปิดใช้งาน ConfigModule สำหรับอ่าน .env file
    ConfigModule.forRoot({
      isGlobal: true, // ทำให้ ConfigModule ใช้ได้ทั่วทั้งแอป
      envFilePath: '.env', // กำหนด path ของไฟล์ environment
    }),
    // นำเข้า feature modules ต่างๆ
    UsersModule, // จัดการเกี่ยวกับ users
    ProductsModule, // จัดการเกี่ยวกับ products
    AuthModule, // จัดการเกี่ยวกับ authentication
  ],
  controllers: [], // ไม่มี controllers ใน root module
  providers: [], // ไม่มี providers ใน root module
})
export class AppModule {}
```

## 3. Feature Module (users.module.ts)

```typescript
// นำเข้า Module decorator
import { Module } from '@nestjs/common';
// นำเข้า controller และ service ของ users
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
// นำเข้า TypeOrmModule สำหรับ database integration
import { TypeOrmModule } from '@nestjs/typeorm';
// นำเข้า User entity
import { User } from './entities/user.entity';

// กำหนด UsersModule เป็น feature module สำหรับจัดการ users
@Module({
  imports: [
    // ลงทะเบียน User entity กับ TypeORM
    TypeOrmModule.forFeature([User]),
  ],
  controllers: [
    UsersController, // ลงทะเบียน UsersController
  ],
  providers: [
    UsersService, // ลงทะเบียน UsersService เป็น provider
  ],
  exports: [
    UsersService, // export UsersService เพื่อให้ modules อื่นสามารถใช้งานได้
  ],
})
export class UsersModule {}
```

## 4. User Entity (entities/user.entity.ts)

```typescript
// นำเข้า decorators สำหรับ TypeORM entity
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

// กำหนด User เป็น database entity
@Entity('users') // กำหนดชื่อ table ในฐานข้อมูล
export class User {
  // กำหนด primary key ที่เป็น auto increment
  @PrimaryGeneratedColumn()
  id: number;

  // กำหนด column สำหรับชื่อผู้ใช้
  @Column({ 
    type: 'varchar', 
    length: 100,
    nullable: false, // ไม่อนุญาตให้เป็น null
  })
  name: string;

  // กำหนด column สำหรับอีเมลซึ่งต้องไม่ซ้ำกัน
  @Column({ 
    type: 'varchar', 
    length: 255,
    unique: true, // ต้องไม่ซ้ำกัน
    nullable: false,
  })
  email: string;

  // กำหนด column สำหรับรหัsผ่าน
  @Column({ 
    type: 'varchar', 
    length: 255,
    nullable: false,
  })
  password: string;

  // กำหนด column สำหรับเบอร์โทรศัพท์ (ไม่บังคับ)
  @Column({ 
    type: 'varchar', 
    length: 20,
    nullable: true, // อนุญาตให้เป็น null
  })
  phone?: string;

  // กำหนด column สำหรับสถานะการใช้งาน
  @Column({ 
    type: 'boolean', 
    default: true, // ค่าเริ่มต้นเป็น true
  })
  isActive: boolean;

  // สร้าง timestamp อัตโนมัติเมื่อสร้าง record
  @CreateDateColumn()
  createdAt: Date;

  // อัปเดต timestamp อัตโนมัติเมื่อแก้ไข record
  @UpdateDateColumn()
  updatedAt: Date;
}
```

## 5. DTO (Data Transfer Object)

```typescript
// create-user.dto.ts
// นำเข้า validation decorators จาก class-validator
import { IsString, IsEmail, MinLength, IsOptional, IsBoolean } from 'class-validator';

// กำหนด DTO สำหรับสร้าง user ใหม่
export class CreateUserDto {
  // ตรวจสอบว่าเป็น string และมีความยาวอย่างน้อย 2 ตัวอักษร
  @IsString({ message: 'Name must be a string' })
  @MinLength(2, { message: 'Name must be at least 2 characters long' })
  name: string;

  // ตรวจสอบรูปแบบอีเมล
  @IsEmail({}, { message: 'Please provide a valid email address' })
  email: string;

  // ตรวจสอบรหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร
  @IsString({ message: 'Password must be a string' })
  @MinLength(6, { message: 'Password must be at least 6 characters long' })
  password: string;

  // เบอร์โทรไม่บังคับ (Optional)
  @IsOptional()
  @IsString({ message: 'Phone must be a string' })
  phone?: string;

  // สถานะการใช้งานไม่บังคับ
  @IsOptional()
  @IsBoolean({ message: 'isActive must be a boolean value' })
  isActive?: boolean;
}

// update-user.dto.ts
// นำเข้า PartialType สำหรับทำให้ properties ทั้งหมดเป็น optional
import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';

// กำหนด UpdateUserDto โดยทำให้ properties ทั้งหมดเป็น optional
export class UpdateUserDto extends PartialType(CreateUserDto) {}
```

## 6. Controller (users.controller.tsx)

```tsx
// นำเข้า decorators และ utilities จาก NestJS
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
  HttpException,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
// นำเข้า service และ DTOs
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
// นำเข้า Guard สำหรับ authentication
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
// นำเข้า interface สำหรับ response
import { ApiResponse } from '../common/interfaces/api-response.interface';

// กำหนด controller สำหรับจัดการ HTTP requests ของ users
@Controller('users') // Route base path: /api/users
@UseGuards(JwtAuthGuard) // ใช้ JWT Guard กับทุก route ใน controller
export class UsersController {
  // Dependency injection ของ UsersService
  constructor(private readonly usersService: UsersService) {}

  /**
   * GET /api/users - ดึงรายการ users ทั้งหมดพร้อม pagination
   */
  @Get()
  async findAll(
    @Query('page') page: string = '1', // รับ query parameter page
    @Query('limit') limit: string = '10', // รับ query parameter limit
    @Query('search') search?: string, // รับ query parameter search (ไม่บังคับ)
  ): Promise<ApiResponse<any>> {
    // แปลง string เป็น number
    const pageNumber = parseInt(page, 10);
    const limitNumber = parseInt(limit, 10);
    
    try {
      // เรียกใช้ service เพื่อดึงข้อมูล
      const result = await this.usersService.findAll(pageNumber, limitNumber, search);
      
      // ส่งผลลัพธ์กลับในรูปแบบ ApiResponse
      return {
        success: true,
        message: 'Users retrieved successfully',
        data: result,
      };
    } catch (error) {
      // จัดการ error และส่ง HTTP exception
      throw new HttpException(
        'Failed to retrieve users',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * GET /api/users/:id - ดึงข้อมูล user ตาม ID
   */
  @Get(':id')
  async findOne(
    @Param('id', ParseIntPipe) id: number, // ใช้ ParseIntPipe เพื่อแปลง string เป็น number
  ): Promise<ApiResponse<any>> {
    try {
      // ค้นหา user ตาม ID
      const user = await this.usersService.findOne(id);
      
      // ตรวจสอบว่าพบ user หรือไม่
      if (!user) {
        throw new HttpException(
          `User with ID ${id} not found`,
          HttpStatus.NOT_FOUND,
        );
      }
      
      // ส่งข้อมูล user กลับ
      return {
        success: true,
        message: 'User retrieved successfully',
        data: user,
      };
    } catch (error) {
      // ส่ง error ต่อไปยัง global exception filter
      throw error;
    }
  }

  /**
   * POST /api/users - สร้าง user ใหม่
   */
  @Post()
  async create(
    @Body() createUserDto: CreateUserDto, // รับข้อมูลจาก request body
  ): Promise<ApiResponse<any>> {
    try {
      // สร้าง user ใหม่ผ่าน service
      const newUser = await this.usersService.create(createUserDto);
      
      // ส่งผลลัพธ์กลับพร้อมสถานะ 201 Created
      return {
        success: true,
        message: 'User created successfully',
        data: newUser,
      };
    } catch (error) {
      // จัดการ error เช่น email ซ้ำ
      if (error.code === '23505') { // PostgreSQL unique constraint error
        throw new HttpException(
          'Email already exists',
          HttpStatus.CONFLICT,
        );
      }
      
      throw new HttpException(
        'Failed to create user',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * PUT /api/users/:id - อัปเดตข้อมูล user
   */
  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number, // รับ ID จาก URL parameter
    @Body() updateUserDto: UpdateUserDto, // รับข้อมูลที่ต้องการอัปเดต
  ): Promise<ApiResponse<any>> {
    try {
      // อัปเดต user ผ่าน service
      const updatedUser = await this.usersService.update(id, updateUserDto);
      
      // ส่งผลลัพธ์กลับ
      return {
        success: true,
        message: 'User updated successfully',
        data: updatedUser,
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * DELETE /api/users/:id - ลบ user
   */
  @Delete(':id')
  async remove(
    @Param('id', ParseIntPipe) id: number, // รับ ID ที่ต้องการลบ
  ): Promise<ApiResponse<any>> {
    try {
      // ลบ user ผ่าน service
      await this.usersService.remove(id);
      
      // ส่งข้อความยืนยันการลบ
      return {
        success: true,
        message: `User with ID ${id} has been deleted successfully`,
        data: null,
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * GET /api/users/search?name=john - ค้นหา user ตามชื่อ
   */
  @Get('search/by-name')
  async searchByName(
    @Query('name') name: string, // รับชื่อที่ต้องการค้นหา
  ): Promise<ApiResponse<any>> {
    try {
      // ตรวจสอบว่ามี query parameter name หรือไม่
      if (!name) {
        throw new HttpException(
          'Name parameter is required',
          HttpStatus.BAD_REQUEST,
        );
      }
      
      // ค้นหา users ตามชื่อ
      const users = await this.usersService.searchByName(name);
      
      // ส่งผลลัพธ์กลับ
      return {
        success: true,
        message: 'Search completed successfully',
        data: users,
      };
    } catch (error) {
      throw error;
    }
  }
}
```

## 7. Service (users.service.ts)

```typescript
// นำเข้า decorators และ exceptions จาก NestJS
import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
// นำเข้า TypeORM repository
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
// นำเข้า entity และ DTOs
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
// นำเข้า bcrypt สำหรับ hash password
import * as bcrypt from 'bcrypt';

// interface สำหรับผลลัพธ์ pagination
interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// กำหนด UsersService เป็น Injectable service
@Injectable()
export class UsersService {
  // Dependency injection ของ User repository
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  /**
   * ดึงรายการ users ทั้งหมดพร้อม pagination และการค้นหา
   */
  async findAll(
    page: number = 1,
    limit: number = 10,
    search?: string,
  ): Promise<PaginatedResult<User>> {
    // คำนวณ offset สำหรับ pagination
    const skip = (page - 1) * limit;
    
    // สร้าง query builder
    const queryBuilder = this.userRepository.createQueryBuilder('user');
    
    // เพิ่มเงื่อนไขการค้นหาหากมี search parameter
    if (search) {
      queryBuilder.where(
        'user.name ILIKE :search OR user.email ILIKE :search',
        { search: `%${search}%` },
      );
    }
    
    // เพิ่ม pagination และเรียงลำดับ
    queryBuilder
      .skip(skip)
      .take(limit)
      .orderBy('user.createdAt', 'DESC');
    
    // ดึงข้อมูลและนับจำนวนทั้งหมด
    const [users, total] = await queryBuilder.getManyAndCount();
    
    // คำนวณจำนวนหน้าทั้งหมด
    const totalPages = Math.ceil(total / limit);
    
    // ส่งผลลัพธ์กลับในรูปแบบ PaginatedResult
    return {
      data: users,
      total,
      page,
      limit,
      totalPages,
    };
  }

  /**
   * ค้นหา user ตาม ID
   */
  async findOne(id: number): Promise<User> {
    // ค้นหา user ใน database
    const user = await this.userRepository.findOne({ 
      where: { id },
    });
    
    // ถ้าไม่พบ user ส่ง NotFoundException
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    
    return user;
  }

  /**
   * ค้นหา user ตาม email
   */
  async findByEmail(email: string): Promise<User | null> {
    // ค้นหา user ตาม email
    return await this.userRepository.findOne({
      where: { email },
    });
  }

  /**
   * สร้าง user ใหม่
   */
  async create(createUserDto: CreateUserDto): Promise<User> {
    // ตรวจสอบว่า email ซ้ำหรือไม่
    const existingUser = await this.findByEmail(createUserDto.email);
    if (existingUser) {
      throw new ConflictException('Email already exists');
    }
    
    // hash password ด้วย bcrypt
    const saltRounds = 10; // กำหนดจำนวนรอบการ salt
    const hashedPassword = await bcrypt.hash(createUserDto.password, saltRounds);
    
    // สร้าง user entity ใหม่
    const user = this.userRepository.create({
      ...createUserDto, // spread ข้อมูลจาก DTO
      password: hashedPassword, // ใช้ password ที่ hash แล้ว
    });
    
    // บันทึกลง database และส่งกลับ
    return await this.userRepository.save(user);
  }

  /**
   * อัปเดตข้อมูล user
   */
  async update(id: number, updateUserDto: UpdateUserDto): Promise<User> {
    // ค้นหา user ที่ต้องการอัปเดต
    const user = await this.findOne(id);
    
    // ถ้ามีการอัปเดต email ตรวจสอบว่าซ้ำหรือไม่
    if (updateUserDto.email && updateUserDto.email !== user.email) {
      const existingUser = await this.findByEmail(updateUserDto.email);
      if (existingUser) {
        throw new ConflictException('Email already exists');
      }
    }
    
    // ถ้ามีการอัปเดต password ให้ hash ใหม่
    if (updateUserDto.password) {
      const saltRounds = 10;
      updateUserDto.password = await bcrypt.hash(updateUserDto.password, saltRounds);
    }
    
    // อัปเดต user entity
    Object.assign(user, updateUserDto);
    
    // บันทึกการเปลี่ยนแปลงและส่งกลับ
    return await this.userRepository.save(user);
  }

  /**
   * ลบ user
   */
  async remove(id: number): Promise<void> {
    // ค้นหา user ที่ต้องการลบ
    const user = await this.findOne(id);
    
    // ลบ user จาก database
    await this.userRepository.remove(user);
  }

  /**
   * ค้นหา users ตามชื่อ
   */
  async searchByName(name: string): Promise<User[]> {
    // ใช้ ILIKE สำหรับการค้นหาแบบไม่แยกตัวพิมพ์เล็ก-ใหญ่
    return await this.userRepository
      .createQueryBuilder('user')
      .where('user.name ILIKE :name', { name: `%${name}%` })
      .orderBy('user.name', 'ASC')
      .getMany();
  }

  /**
   * ตรวจสอบรหัสผ่าน
   */
  async validatePassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
    // เปรียบเทียบ password ที่ไม่ได้ hash กับที่ hash แล้ว
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  /**
   * อัปเดตสถานะการใช้งาน
   */
  async updateActiveStatus(id: number, isActive: boolean): Promise<User> {
    // ค้นหา user ที่ต้องการอัปเดต
    const user = await this.findOne(id);
    
    // อัปเดตสถานะ
    user.isActive = isActive;
    
    // บันทึกและส่งกลับ
    return await this.userRepository.save(user);
  }
}
```

## 8. Auth Guard (guards/jwt-auth.guard.ts)

```typescript
// นำเข้า dependencies สำหรับ JWT authentication
import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Observable } from 'rxjs';
import { Request } from 'express';

// กำหนด AuthGuard เป็น Injectable guard
@Injectable()
export class JwtAuthGuard implements CanActivate {
  // Dependency injection ของ JwtService
  constructor(private readonly jwtService: JwtService) {}

  /**
   * ตรวจสอบสิทธิ์การเข้าถึง
   */
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    // ดึง HTTP request จาก execution context
    const request = context.switchToHttp().getRequest<Request>();
    
    // ดึง token จาก Authorization header
    const token = this.extractTokenFromHeader(request);
    
    // ถ้าไม่มี token ส่ง UnauthorizedException
    if (!token) {
      throw new UnauthorizedException('Access token not found');
    }

    try {
      // ตรวจสอบและ decode JWT token
      const payload = this.jwtService.verify(token);
      
      // เพิ่ม user information ลงใน request object
      request['user'] = payload;
      
      // อนุญาตให้เข้าถึง
      return true;
    } catch (error) {
      // ถ้า token ไม่ valid ส่ง UnauthorizedException
      throw new UnauthorizedException('Invalid access token');
    }
  }

  /**
   * ดึง JWT token จาก Authorization header
   */
  private extractTokenFromHeader(request: Request): string | undefined {
    // ตรวจสอบ Authorization header
    const authHeader = request.headers.authorization;
    
    // ตรวจสอบรูปแบบ "Bearer <token>"
    if (authHeader && authHeader.startsWith('Bearer ')) {
      // ตัด "Bearer " ออกและคืนค่า token
      return authHeader.substring(7);
    }
    
    // คืนค่า undefined ถ้าไม่มี token
    return undefined;
  }
}
```

## 9. API Response Interface (interfaces/api-response.interface.ts)

```typescript
// กำหนด interface สำหรับ standard API response format
export interface ApiResponse<T> {
  success: boolean; // สถานะความสำเร็จของ request
  message: string; // ข้อความอธิบายผลลัพธ์
  data: T | null; // ข้อมูลที่ต้องการส่งกลับ (generic type)
  errors?: string[]; // รายการข้อผิดพลาด (ไม่บังคับ)
  meta?: { // ข้อมูล metadata (ไม่บังคับ)
    page?: number; // หน้าปัจจุบันสำหรับ pagination
    limit?: number; // จำนวนรายการต่อหน้า
    total?: number; // จำนวนรายการทั้งหมด
    totalPages?: number; // จำนวนหน้าทั้งหมด
  };
}

// interface สำหรับ error response
export interface ErrorResponse {
  success: false; // จะเป็น false เสมอสำหรับ error
  message: string; // ข้อความ error หลัก
  errors: string[]; // รายละเอียด errors
  statusCode: number; // HTTP status code
  timestamp: string; // เวลาที่เกิด error
  path: string; // API path ที่เกิด error
}
```

## 10. Package.json และ Scripts

```json
{
  "name": "nestjs-typescript-backend",
  "version": "1.0.0",
  "description": "NestJS TypeScript Backend with TSX support",
  "scripts": {
    "build": "nest build", // คอมไพล์โปรเจ็กต์
    "format": "prettier --write \"src/**/*.ts\" \"test/**/*.ts\"", // จัดรูปแบบโค้ด
    "start": "nest start", // รัน production build
    "start:dev": "nest start --watch", // รันในโหมด development พร้อม auto-reload
    "start:debug": "nest start --debug --watch", // รันในโหมด debug
    "start:prod": "node dist/main", // รัน production จากไฟล์ที่คอมไพล์แล้ว
    "lint": "eslint \"{src,apps,libs,test}/**/*.ts\" --fix", // ตรวจสอบและแก้ไข code style
    "test": "jest", // รัน unit tests
    "test:watch": "jest --watch", // รัน tests ในโหมด watch
    "test:cov": "jest --coverage", // รัน tests พร้อมตรวจสอบ code coverage
    "test:e2e": "jest --config ./test/jest-e2e.json" // รัน end-to-end tests
  },
  "dependencies": {
    "@nestjs/common": "^10.0.0", // NestJS core decorators และ utilities
    "@nestjs/core": "^10.0.0", // NestJS application framework
    "@nestjs/platform-express": "^10.0.0", // Express platform adapter
    "@nestjs/config": "^10.0.0", // Configuration management
    "@nestjs/typeorm": "^10.0.0", // TypeORM integration
    "@nestjs/jwt": "^10.0.0", // JWT authentication
    "typeorm": "^0.3.0", // ORM สำหรับ database
    "pg": "^8.11.0", // PostgreSQL driver
    "class-validator": "^0.14.0", // Validation decorators
    "class-transformer": "^0.5.0", // Object transformation
    "bcrypt": "^5.1.0", // Password hashing
    "rxjs": "^7.8.1", // Reactive programming library
    "reflect-metadata": "^0.1.13" // Metadata reflection API
  },
  "devDependencies": {
    "@nestjs/cli": "^10.0.0", // NestJS command line interface
    "@nestjs/schematics": "^10.0.0", // NestJS code generation
    "@nestjs/testing": "^10.0.0", // Testing utilities
    "@types/express": "^4.17.17", // TypeScript definitions สำหรับ Express
    "@types/jest": "^29.5.2", // TypeScript definitions สำหรับ Jest
    "@types/node": "^20.3.1", // TypeScript definitions สำหรับ Node.js
    "@types/bcrypt": "^5.0.0", // TypeScript definitions สำหรับ bcrypt
    "@typescript-eslint/eslint-plugin": "^6.0.0", // ESLint plugin สำหรับ TypeScript
    "@typescript-eslint/parser": "^6.0.0", // ESLint parser สำหรับ TypeScript
    "eslint": "^8.42.0", // JavaScript/TypeScript linter
    "eslint-config-prettier": "^9.0.0", // ESLint config ที่เข้ากันได้กับ Prettier
    "eslint-plugin-prettier": "^5.0.0", // ESLint plugin สำหรับ Prettier
    "jest": "^29.5.0", // Testing framework
    "prettier": "^3.0.0", // Code formatter
    "source-map-support": "^0.5.21", // Source map support สำหรับ debugging
    "supertest": "^6.3.3", // HTTP testing library
    "ts-jest": "^29.1.0", // Jest transformer สำหรับ TypeScript
    "ts-loader": "^9.4.3", // TypeScript loader สำหรับ Webpack
    "ts-node": "^10.9.1", // TypeScript execution engine
    "tsconfig-paths": "^4.2.0", // Path mapping สำหรับ TypeScript
    "typescript": "^5.1.3" // TypeScript compiler
  }
}
```

## 🔄 NestJS Application Lifecycle

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        🚀 Application Bootstrap                         │
└─────────────────────────┬───────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  1️⃣ Module Registration                                                │
│     ┌─────────────┐    ┌─────────────┐    ┌─────────────┐             │
│     │ AppModule   │───►│ UsersModule │───►│ AuthModule  │             │
│     │ (Root)      │    │             │    │             │             │
│     └─────────────┘    └─────────────┘    └─────────────┘             │
└─────────────────────────┬───────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  2️⃣ Dependency Injection Container                                     │
│     ┌─────────────┐    ┌─────────────┐    ┌─────────────┐             │
│     │Controllers  │    │  Services   │    │ Repositories│             │
│     │   (HTTP)    │───►│ (Business)  │───►│   (Data)    │             │
│     └─────────────┘    └─────────────┘    └─────────────┘             │
└─────────────────────────┬───────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  3️⃣ Middleware & Guards Setup                                          │
│     ┌─────────────┐    ┌─────────────┐    ┌─────────────┐             │
│     │Global Pipes │    │   Guards    │    │Interceptors │             │
│     │(Validation) │    │   (Auth)    │    │ (Logging)   │             │
│     └─────────────┘    └─────────────┘    └─────────────┘             │
└─────────────────────────┬───────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  4️⃣ Server Start & Route Registration                                  │
│     🌐 HTTP Server listening on http://localhost:3001                   │
│     📍 Routes: /api/users, /api/auth, /api/products                    │
└─────────────────────────────────────────────────────────────────────────┘
```

## 🎯 Request Execution Pipeline

```
🔄 Incoming HTTP Request Flow:

1️⃣  [HTTP Request] ──┐
                    │
2️⃣  [CORS Check] ◄──┘
                    │
3️⃣  [Global Prefix] ◄─ /api/*
                    │
4️⃣  [Route Matching] ◄─ /api/users/:id
                    │
5️⃣  [Guards] ◄──────── 🛡️ JWT Authentication
                    │
6️⃣  [Interceptors] ◄── 📊 Logging (Before)
                    │
7️⃣  [Pipes] ◄───────── ✅ DTO Validation
                    │
8️⃣  [Controller] ◄──── 🎛️ Route Handler
                    │
9️⃣  [Service] ◄─────── 💼 Business Logic
                    │
🔟  [Repository] ◄──── 🗃️ Database Query
                    │
1️⃣1️⃣ [Response] ◄─────── 📤 JSON Output
                    │
1️⃣2️⃣ [Interceptors] ◄── 📊 Logging (After)
```

## 🏗️ Module Loading Sequence

```
📦 Module Initialization Order:

┌────────────────────────────────────────────────────────────────┐
│ Phase 1: Core Modules                                          │
├────────────────────────────────────────────────────────────────┤
│ 1. ConfigModule      ← Environment Variables                   │
│ 2. DatabaseModule    ← Connection Setup                        │
│ 3. AuthModule        ← JWT Configuration                       │
└────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌────────────────────────────────────────────────────────────────┐
│ Phase 2: Feature Modules                                       │
├────────────────────────────────────────────────────────────────┤
│ 4. UsersModule       ← User Management                         │
│ 5. ProductsModule    ← Product Management                      │
│ 6. OrdersModule      ← Order Processing                        │
└────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌────────────────────────────────────────────────────────────────┐
│ Phase 3: Application Finalization                              │
├────────────────────────────────────────────────────────────────┤
│ 7. Global Pipes      ← Validation Setup                       │
│ 8. Global Guards     ← Authentication Setup                   │
│ 9. Global Filters    ← Error Handling Setup                   │
│ 10. Server Start     ← HTTP Listener                          │
└────────────────────────────────────────────────────────────────┘
```

## 🔍 Dependency Injection Map

```
                    🏠 Application Context
                           │
        ┌─────────────────┬┴┬─────────────────┐
        │                 │ │                 │
    👥 Users          🔐 Auth            🛍️ Products
    │                     │                     │
    ├─ 🎛️ Controller      ├─ 🎛️ Controller      ├─ 🎛️ Controller
    ├─ 💼 Service         ├─ 💼 Service         ├─ 💼 Service  
    ├─ 🗃️ Repository      └─ 🛡️ Guards          └─ 🗃️ Repository
    └─ 📝 DTOs
    
📋 Injection Pattern:
Controller ← Service ← Repository ← Database
     ↑         ↑         ↑
   Guards    DTOs    Entities
```

## 📊 Performance & Monitoring Flow

```
┌──────────────────────────────────────────────────────────────────┐
│                    📈 Monitoring Pipeline                        │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  🔍 Request Logging    ┌─────────────┐    📊 Metrics Collection │
│      ──────────────────►│ Interceptor │◄─────────────────────    │
│                         └─────────────┘                          │
│                               │                                  │
│                               ▼                                  │
│  ⏱️ Performance        ┌─────────────┐    🚨 Error Tracking     │
│      ──────────────────►│   Logger    │◄─────────────────────    │
│                         └─────────────┘                          │
│                               │                                  │
│                               ▼                                  │
│  📈 Database Stats     ┌─────────────┐    💾 Health Checks      │
│      ──────────────────►│  Dashboard  │◄─────────────────────    │
│                         └─────────────┘                          │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

## 🛠️ Development Workflow

```
🔄 Development Cycle:

1️⃣ Code Changes        ┌─────────────┐
   ──────────────────► │   Hot       │
                        │  Reload     │ ◄── File Watcher
2️⃣ Auto Restart        └─────────────┘
   ◄──────────────────                │
                                       ▼
3️⃣ Type Checking       ┌─────────────┐
   ──────────────────► │ TypeScript  │
                        │ Compiler    │
4️⃣ Compilation         └─────────────┘
   ◄──────────────────                │
                                       ▼
5️⃣ Testing             ┌─────────────┐
   ──────────────────► │    Jest     │ ◄── Unit Tests
                        │   Runner    │
6️⃣ Results             └─────────────┘
   ◄──────────────────                │
                                       ▼
                       ┌─────────────┐
                       │ Live Server │ ◄── http://localhost:3001
                       └─────────────┘
```

## 🚀 การใช้งานจริงและคำสั่งที่สำคัญ

```bash
# 📦 การติดตั้งและสร้างโปรเจ็กต์
npm i -g @nestjs/cli                 # ติดตั้ง NestJS CLI
nest new nestjs-typescript-backend   # สร้างโปรเจ็กต์ใหม่
cd nestjs-typescript-backend         # เข้าไปในโฟลเดอร์

# 🏗️ การสร้าง components
nest generate module users           # สร้าง module
nest generate controller users       # สร้าง controller  
nest generate service users          # สร้าง service
nest generate class users/dto/create-user.dto --no-spec  # สร้าง DTO

# 🔧 การพัฒนา
npm run start:dev                    # รันในโหมด development
npm run start:debug                  # รันในโหมด debug
npm run build                        # build สำหรับ production
npm run start:prod                   # รัน production build

# 🧪 การทดสอบ
npm run test                         # รัน unit tests
npm run test:watch                   # รัน tests แบบ watch mode
npm run test:cov                     # รัน tests พร้อม coverage
npm run test:e2e                     # รัน end-to-end tests

# 📊 Code quality
npm run lint                         # ตรวจสอบ code style
npm run format                       # จัดรูปแบบ code
```
```