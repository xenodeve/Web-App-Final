import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User, UserResponse } from './interfaces/user.interface';

@Injectable()
export class UsersService {
  private users: User[] = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      password: 'hashedPassword123',
      phone: '0812345678',
      address: 'Bangkok, Thailand',
      role: 'admin',
      isActive: true,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01'),
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      password: 'hashedPassword456',
      phone: '0887654321',
      role: 'user',
      isActive: true,
      createdAt: new Date('2024-01-02'),
      updatedAt: new Date('2024-01-02'),
    },
    {
      id: 3,
      name: 'Bob Wilson',
      email: 'bob@example.com',
      password: 'hashedPassword789',
      role: 'moderator',
      isActive: false,
      createdAt: new Date('2024-01-03'),
      updatedAt: new Date('2024-01-03'),
    },
  ];

  private nextId = 4;

  findAll(page: number = 1, limit: number = 10, search?: string, role?: string) {
    let filteredUsers = [...this.users];

    // Filter by search term
    if (search) {
      filteredUsers = filteredUsers.filter(user =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Filter by role
    if (role) {
      filteredUsers = filteredUsers.filter(user => user.role === role);
    }

    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedUsers = filteredUsers.slice(startIndex, endIndex);

    return {
      data: paginatedUsers.map(this.sanitizeUser),
      meta: {
        total: filteredUsers.length,
        page,
        limit,
        totalPages: Math.ceil(filteredUsers.length / limit),
      },
    };
  }

  findOne(id: number): UserResponse {
    const user = this.users.find(user => user.id === id);
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return this.sanitizeUser(user);
  }

  create(createUserDto: CreateUserDto): UserResponse {
    // Check if email already exists
    const existingUser = this.users.find(user => user.email === createUserDto.email);
    if (existingUser) {
      throw new BadRequestException('Email already exists');
    }

    const newUser: User = {
      id: this.nextId++,
      ...createUserDto,
      password: `hashed_${createUserDto.password}`, // In real app, use bcrypt
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.users.push(newUser);
    console.log(`✅ User created: ${newUser.name} (${newUser.email})`);
    
    return this.sanitizeUser(newUser);
  }

  update(id: number, updateUserDto: UpdateUserDto): UserResponse {
    const userIndex = this.users.findIndex(user => user.id === id);
    
    if (userIndex === -1) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    // Check email uniqueness if email is being updated
    if (updateUserDto.email) {
      const existingUser = this.users.find(user => 
        user.email === updateUserDto.email && user.id !== id
      );
      if (existingUser) {
        throw new BadRequestException('Email already exists');
      }
    }

    this.users[userIndex] = {
      ...this.users[userIndex],
      ...updateUserDto,
      updatedAt: new Date(),
    };

    console.log(`📝 User updated: ${this.users[userIndex].name}`);
    return this.sanitizeUser(this.users[userIndex]);
  }

  remove(id: number): { message: string } {
    const userIndex = this.users.findIndex(user => user.id === id);
    
    if (userIndex === -1) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    const deletedUser = this.users[userIndex];
    this.users.splice(userIndex, 1);
    
    console.log(`🗑️ User deleted: ${deletedUser.name}`);
    return { message: `User ${deletedUser.name} has been successfully deleted` };
  }

  searchByName(name: string): UserResponse[] {
    const matchedUsers = this.users.filter(user =>
      user.name.toLowerCase().includes(name.toLowerCase())
    );
    return matchedUsers.map(this.sanitizeUser);
  }

  getStats() {
    const totalUsers = this.users.length;
    const activeUsers = this.users.filter(user => user.isActive).length;
    const usersByRole = this.users.reduce((acc, user) => {
      acc[user.role] = (acc[user.role] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return {
      total: totalUsers,
      active: activeUsers,
      inactive: totalUsers - activeUsers,
      byRole: usersByRole,
    };
  }

  toggleUserStatus(id: number): UserResponse {
    const user = this.users.find(user => user.id === id);
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    user.isActive = !user.isActive;
    user.updatedAt = new Date();

    console.log(`🔄 User status toggled: ${user.name} is now ${user.isActive ? 'active' : 'inactive'}`);
    return this.sanitizeUser(user);
  }

  // Remove password from user object
  private sanitizeUser(user: User): UserResponse {
    const { password, ...sanitizedUser } = user;
    return sanitizedUser;
  }
}