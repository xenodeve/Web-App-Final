# NestJS Backend Example

## 🚀 การติดตั้งและเริ่มต้นใช้งาน

### Prerequisites
- Node.js (v16+)
- npm หรือ yarn

### Installation
```bash
# ติดตั้ง dependencies
npm install

# หรือใช้ yarn
yarn install
```

### การรันโปรเจ็กต์

```bash
# Development mode (auto-reload)
npm run start:dev

# Production mode
npm run start:prod

# Debug mode
npm run start:debug
```

## 📡 API Endpoints

### Users API
- `GET /api/users` - ดึงรายการผู้ใช้ทั้งหมด
- `GET /api/users/:id` - ดึงข้อมูลผู้ใช้ตาม ID
- `POST /api/users` - สร้างผู้ใช้ใหม่
- `PUT /api/users/:id` - อัพเดทข้อมูลผู้ใช้
- `DELETE /api/users/:id` - ลบผู้ใช้
- `GET /api/users/search?name=xxx` - ค้นหาผู้ใช้ตามชื่อ
- `GET /api/users/stats` - สถิติผู้ใช้
- `PATCH /api/users/:id/status` - เปลี่ยนสถานะผู้ใช้

### Products API
- `GET /api/products` - ดึงรายการสินค้าทั้งหมด
- `POST /api/products` - สร้างสินค้าใหม่

## 🎯 คุณสมบัติสำคัญ

### 1. Validation (DTO)
```typescript
export class CreateUserDto {
  @IsString()
  @MinLength(2)
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;
}
```

### 2. Error Handling
- `NotFoundException` - เมื่อไม่พบข้อมูล
- `BadRequestException` - เมื่อข้อมูลไม่ถูกต้อง

### 3. CORS Support
- เปิดใช้งาน CORS สำหรับ Frontend

### 4. Global Validation
- ใช้ ValidationPipe ทั่วทั้งแอป

## 📁 โครงสร้างโปรเจ็กต์

```
src/
├── app.module.ts          # Root module
├── main.ts               # Entry point
├── users/
│   ├── dto/              # Data Transfer Objects
│   ├── interfaces/       # TypeScript interfaces
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
└── products/
    ├── products.controller.ts
    ├── products.service.ts
    └── products.module.ts
```

## 🧪 การทดสอบ API

### ใช้ Postman หรือ curl

#### สร้างผู้ใช้ใหม่
```bash
curl -X POST http://localhost:3001/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "phone": "0812345678"
  }'
```

#### ดึงรายการผู้ใช้
```bash
curl http://localhost:3001/api/users?page=1&limit=10
```

#### ค้นหาผู้ใช้
```bash
curl http://localhost:3001/api/users/search?name=john
```

## 🔧 Configuration

### Environment Variables
สร้างไฟล์ `.env`:
```env
PORT=3001
NODE_ENV=development
```

## 📚 NestJS Concepts ที่ใช้

### 1. Decorators
- `@Controller()` - กำหนด route prefix
- `@Get()`, `@Post()`, `@Put()`, `@Delete()` - HTTP methods
- `@Body()` - รับข้อมูลจาก request body
- `@Param()` - รับ parameters จาก URL
- `@Query()` - รับ query parameters

### 2. Dependency Injection
```typescript
constructor(private readonly usersService: UsersService) {}
```

### 3. Modules
```typescript
@Module({
  imports: [],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService]
})
```

### 4. Guards (สำหรับ Authentication)
```typescript
@UseGuards(AuthGuard)
@Get('profile')
getProfile() {
  // Protected route
}
```

## 🐛 Debugging

### Logs
ดู console logs เมื่อรันแอป:
```
🚀 NestJS Application is running!
📡 Server: http://localhost:3001
📋 API Docs: http://localhost:3001/api
```

### Common Issues
1. **Port ถูกใช้งาน** - เปลี่ยน port ใน main.ts
2. **Validation errors** - ตรวจสอบ DTO
3. **CORS errors** - ตรวจสอบ origin ใน main.ts

## 📖 เพิ่มเติม

### Next Steps
1. เพิ่ม Database (TypeORM/Prisma)
2. Authentication & JWT
3. File Upload
4. Testing (Unit & E2E)
5. Documentation (Swagger)

### Resources
- [NestJS Documentation](https://docs.nestjs.com)
- [TypeScript](https://www.typescriptlang.org)
- [Class Validator](https://github.com/typestack/class-validator)