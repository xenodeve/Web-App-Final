# React HTTP Requests และการติดต่อ Backend

## แผนผังการทำงาน HTTP Communication

```
React Components
      ↓ (User Action)
HTTP Client (fetch/axios)
      ↓ (HTTP Request)
Backend API Server
      ↓ (Process & Database)
HTTP Response
      ↓ (JSON Data)
React State Update
      ↓ (Re-render)
UI Update
```

## โครงสร้างโปรเจ็กต์

```
src/
├── services/
│   ├── api.js              # Base API configuration
│   ├── userService.js      # User-related API calls
│   ├── productService.js   # Product-related API calls
│   └── authService.js      # Authentication API calls
├── hooks/
│   ├── useApi.js          # Custom hook for API calls
│   ├── useFetch.js        # Custom hook for data fetching
│   └── useAuth.js         # Authentication hook
├── utils/
│   ├── httpClient.js      # HTTP client configuration
│   └── errorHandler.js    # Error handling utilities
├── contexts/
│   └── AuthContext.jsx    # Authentication context
└── components/
    ├── DataTable.jsx
    ├── UserForm.jsx
    └── ProductList.jsx
```

## 1. Base API Service Configuration (TypeScript Implementation)

```tsx
// services/api.ts - TypeScript API Client Configuration

// Type definitions สำหรับ API responses และ configurations
interface ApiResponse<T = any> {
  data: T;                          // ข้อมูลที่ได้จาก API
  success: boolean;                 // สถานะการทำงานของ API
  message?: string;                 // ข้อความแจ้งเตือน (ถ้ามี)
  errors?: Record<string, string>;  // Error messages จาก validation
}

// Interface สำหรับ HTTP request configuration
interface RequestConfig {
  method: string;                   // HTTP method (GET, POST, PUT, etc.)
  headers: Record<string, string>;  // HTTP headers
  body?: string;                    // Request body (สำหรับ POST/PUT)
}

// Type สำหรับ HTTP methods
type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

// Type สำหรับ custom headers
type CustomHeaders = Record<string, string>;

// Environment configuration with type safety
const API_BASE_URL: string = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001/api';

// HTTP Client Class พร้อม TypeScript types
class ApiClient {
  private baseURL: string;                      // Base URL สำหรับ API
  private defaultHeaders: Record<string, string>; // Default headers ทุก request

  constructor() {
    this.baseURL = API_BASE_URL;                // กำหนด base URL
    this.defaultHeaders = {                     // กำหนด default headers
      'Content-Type': 'application/json',       // ระบุ content type เป็น JSON
    };
  }

  // ฟังก์ชันดึง authentication token จาก localStorage
  private getAuthToken(): string | null {
    return localStorage.getItem('authToken');   // ดึง token ที่เก็บไว้ใน browser
  }

  // ฟังก์ชันสร้าง headers พร้อม authentication
  private buildHeaders(customHeaders: CustomHeaders = {}): Record<string, string> {
    const headers = { ...this.defaultHeaders, ...customHeaders }; // รวม default และ custom headers
    
    const token = this.getAuthToken();          // ดึง auth token
    if (token) {
      headers.Authorization = `Bearer ${token}`; // เพิ่ม Authorization header
    }
    
    return headers;
  }

  // ฟังก์ชันสร้าง complete URL จาก endpoint
  private buildUrl(endpoint: string): string {
    return `${this.baseURL}${endpoint}`;        // รวม base URL กับ endpoint
  }

  // Generic request method พร้อม comprehensive error handling
  async request<T = any>(
    method: HttpMethod,                         // HTTP method
    endpoint: string,                           // API endpoint
    data: any = null,                          // Request data
    customHeaders: CustomHeaders = {}           // Custom headers
  ): Promise<T> {
    const url: string = this.buildUrl(endpoint); // สร้าง complete URL
    const headers = this.buildHeaders(customHeaders); // สร้าง headers

    const config: RequestConfig = {             // กำหนด request configuration
      method: method.toUpperCase(),             // แปลง method เป็น uppercase
      headers,                                  // ใส่ headers
    };

    // เพิ่ม request body สำหรับ POST, PUT, PATCH
    if (data && ['POST', 'PUT', 'PATCH'].includes(method.toUpperCase())) {
      config.body = JSON.stringify(data);       // แปลง data เป็น JSON string
    }

    try {
      const response: Response = await fetch(url, config); // ส่ง HTTP request
      
      // จัดการ response types ที่แตกต่างกัน
      const contentType: string | null = response.headers.get('Content-Type');
      let responseData: any;
      
      if (contentType && contentType.includes('application/json')) {
        responseData = await response.json();   // Parse JSON response
      } else {
        responseData = await response.text();   // Parse text response
      }

      if (!response.ok) {                      // ตรวจสอบ HTTP status
        throw new ApiError(
          responseData.message || 'Request failed', // Error message
          response.status,                      // HTTP status code
          responseData                          // Response data
        );
      }

      return responseData as T;                 // Return typed response
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;                            // Re-throw API errors
      }
      
      // จัดการ Network errors และ errors อื่นๆ
      throw new ApiError(
        'Network error occurred',               // Generic network error message
        0,                                      // Status 0 สำหรับ network errors
        { originalError: (error as Error).message } // เก็บ original error
      );
    }
  }

  // HTTP Methods พร้อม TypeScript generics สำหรับ type-safe responses
  async get<T = any>(endpoint: string, customHeaders: CustomHeaders = {}): Promise<T> {
    return this.request<T>('GET', endpoint, null, customHeaders); // GET request ไม่ต้องมี body
  }

  async post<T = any>(endpoint: string, data: any, customHeaders: CustomHeaders = {}): Promise<T> {
    return this.request<T>('POST', endpoint, data, customHeaders); // POST request พร้อม data
  }

  async put<T = any>(endpoint: string, data: any, customHeaders: CustomHeaders = {}): Promise<T> {
    return this.request<T>('PUT', endpoint, data, customHeaders); // PUT request สำหรับ update ทั้งหมด
  }

  async patch<T = any>(endpoint: string, data: any, customHeaders: CustomHeaders = {}): Promise<T> {
    return this.request<T>('PATCH', endpoint, data, customHeaders); // PATCH request สำหรับ partial update
  }

  async delete<T = any>(endpoint: string, customHeaders: CustomHeaders = {}): Promise<T> {
    return this.request<T>('DELETE', endpoint, null, customHeaders); // DELETE request ไม่ต้องมี body
  }

  // File upload method พร้อม TypeScript types และ progress tracking
  async uploadFile<T = any>(
    endpoint: string,                           // Upload endpoint
    file: File,                                // File object ที่จะ upload
    additionalData: Record<string, string> = {} // ข้อมูลเพิ่มเติมที่จะส่งไปด้วย
  ): Promise<T> {
    const formData = new FormData();            // สร้าง FormData สำหรับ multipart upload
    formData.append('file', file);              // เพิ่ม file เข้าไปใน form
    
    // เพิ่มข้อมูลเพิ่มเติมลงใน form
    Object.entries(additionalData).forEach(([key, value]) => {
      formData.append(key, value);              // เพิ่มแต่ละ field ลงใน form
    });

    const token = this.getAuthToken();          // ดึง authentication token
    const headers: Record<string, string> = {}; // สร้าง headers object
    if (token) {
      headers.Authorization = `Bearer ${token}`; // เพิ่ม auth header
    }
    // ไม่ต้องกำหนด Content-Type สำหรับ FormData - browser จะกำหนดให้พร้อม boundary

    try {
      const response: Response = await fetch(this.buildUrl(endpoint), {
        method: 'POST',                         // Upload ใช้ POST method
        headers,                                // ส่ง headers
        body: formData,                         // ส่ง FormData
      });

      if (!response.ok) {                      // ตรวจสอบ response status
        const errorData = await response.json();
        throw new ApiError(
          errorData.message || 'Upload failed', // Error message
          response.status,                      // HTTP status
          errorData                            // Error data
        );
      }

      return await response.json() as T;       // Return typed response
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;                            // Re-throw API errors
      }
      throw new ApiError(
        'Upload failed',                        // Generic upload error
        0, 
        { originalError: (error as Error).message }
      );
    }
  }
}

// Custom Error class พร้อม TypeScript types
class ApiError extends Error {
  public readonly name: string = 'ApiError'; // Error type identifier
  public readonly status: number;             // HTTP status code
  public readonly data: any;                  // Additional error data

  constructor(
    message: string,                          // Error message
    status: number,                           // HTTP status code
    data: any = null                          // Additional error information
  ) {
    super(message);                           // เรียก parent constructor
    this.status = status;                     // กำหนด HTTP status
    this.data = data;                         // กำหนดข้อมูลเพิ่มเติม
    
    // Maintain proper stack trace (สำหรับ debugging)
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, ApiError);
    }
  }

  // Helper method สำหรับตรวจสอบ error type
  public isClientError(): boolean {
    return this.status >= 400 && this.status < 500; // 4xx errors
  }

  public isServerError(): boolean {
    return this.status >= 500 && this.status < 600; // 5xx errors
  }

  public isNetworkError(): boolean {
    return this.status === 0;                 // Network connectivity issues
  }
}

// Create singleton instance - ใช้ instance เดียวทั่วทั้งแอป
const apiClient: ApiClient = new ApiClient();

// Export types และ instances
export { TokenManager };
```

### แผนผังการทำงาน Authentication Flow
```
Authentication Flow Architecture:
┌─────────────────────────────────────────────────────────────┐
│                    User Login Process                       │
├─────────────────────────────────────────────────────────────┤
│ 1. User submits credentials (email + password)             │
│ 2. Frontend validates input format                         │
│ 3. Send POST request to /auth/login                        │
│ 4. Backend validates credentials against database          │
│ 5. Generate JWT access token + refresh token               │
│ 6. Return tokens + user data to frontend                   │
│ 7. Store tokens in localStorage                            │
│ 8. Redirect user to dashboard/protected area               │
└─────────────────────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────────────────────┐
│                  Token Management                           │
├─────────────────────────────────────────────────────────────┤
│ Access Token (JWT)   │ Refresh Token                        │
│ • Short-lived (15m)  │ • Long-lived (7 days)               │
│ • Contains user info │ • Used to get new access tokens     │
│ • Sent in headers    │ • Stored securely                   │
│ • Auto-expires       │ • Can be revoked                    │
└─────────────────────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────────────────────┐
│                  API Request Cycle                          │
├─────────────────────────────────────────────────────────────┤
│ 1. Check if access token exists and is valid               │
│ 2. If expired → use refresh token to get new access token  │
│ 3. Add Authorization header: Bearer <access_token>          │
│ 4. Send API request                                         │
│ 5. Handle responses:                                        │
│    • 200: Success → process data                           │
│    • 401: Unauthorized → redirect to login                 │
│    • 403: Forbidden → show access denied                   │
│    • 500: Server error → show error message               │
└─────────────────────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────────────────────┐
│                    Logout Process                           │
├─────────────────────────────────────────────────────────────┤
│ 1. User clicks logout button                               │
│ 2. Send POST request to /auth/logout                       │
│ 3. Backend invalidates refresh token                       │
│ 4. Clear all tokens from localStorage                      │
│ 5. Redirect to login page                                  │
│ 6. Reset application state                                  │
└─────────────────────────────────────────────────────────────┘

Security Best Practices:
┌─────────────────────────────────────────────────────────────┐
│                  Security Considerations                    │
├─────────────────────────────────────────────────────────────┤
│ • Store tokens in localStorage (not sessionStorage)        │
│ • Implement automatic token refresh                        │
│ • Use HTTPS for all authentication requests                │
│ • Validate tokens on every protected route                 │
│ • Implement proper error handling                          │
│ • Clear sensitive data on logout                           │
│ • Use strong password policies                             │
│ • Implement rate limiting for login attempts               │
└─────────────────────────────────────────────────────────────┘
export default apiClient;
```

### แผนผังการทำงาน API Client Architecture
```
API Client Architecture Flow:
┌─────────────────────────────────────────────────────────────┐
│                    React Component                          │
├─────────────────────────────────────────────────────────────┤
│ • User interactions (button clicks, form submissions)      │
│ • State management (loading, error, data)                  │
│ • UI rendering and updates                                  │
└─────────────────────────────────────────────────────────────┘
           ↓ API Call
┌─────────────────────────────────────────────────────────────┐
│                    API Client Layer                        │
├─────────────────────────────────────────────────────────────┤
│ • Request configuration (headers, auth, URL building)      │
│ • TypeScript type safety and validation                    │
│ • Error handling and response processing                   │
│ • Authentication token management                          │
└─────────────────────────────────────────────────────────────┘
           ↓ HTTP Request
┌─────────────────────────────────────────────────────────────┐
│                    Network Layer                           │
├─────────────────────────────────────────────────────────────┤
│ • Fetch API / XMLHttpRequest                              │
│ • HTTP protocol handling                                   │
│ • Network connectivity and timeouts                       │
└─────────────────────────────────────────────────────────────┘
           ↓ Network Request
┌─────────────────────────────────────────────────────────────┐
│                    Backend API Server                      │
├─────────────────────────────────────────────────────────────┤
│ • Route handling and business logic                        │
│ • Database operations and data processing                  │
│ • Authentication and authorization                         │
│ • Response formatting (JSON/XML/etc.)                     │
└─────────────────────────────────────────────────────────────┘
           ↓ Response Data
┌─────────────────────────────────────────────────────────────┐
│                   Response Processing                      │
├─────────────────────────────────────────────────────────────┤
│ Success Response         │ Error Response                  │
│ • Data parsing          │ • Error classification          │
│ • Type casting          │ • Status code handling          │
 │ • State updates         │ • User-friendly messages        │
│ • UI re-rendering       │ • Retry mechanisms              │
└─────────────────────────────────────────────────────────────┘

HTTP Methods และการใช้งาน:
┌─────────────────────────────────────────────────────────────┐
│                    HTTP Methods Usage                      │
├─────────────────────────────────────────────────────────────┤
│ GET    → ดึงข้อมูล (Read operations)                        │
│ POST   → สร้างข้อมูลใหม่ (Create operations)                │
│ PUT    → อัพเดทข้อมูลทั้งหมด (Full update)                    │
│ PATCH  → อัพเดทข้อมูลบางส่วน (Partial update)                │
│ DELETE → ลบข้อมูล (Delete operations)                       │
└─────────────────────────────────────────────────────────────┘
```

## 2. Service Modules (TypeScript Implementation)

```tsx
// services/userService.ts - User-related API operations
import apiClient, { type ApiResponse } from './api';

// Type definitions สำหรับ User data structures
interface User {
  id: number;                       // Unique user identifier
  name: string;                     // User's full name
  email: string;                    // User's email address
  role: UserRole;                   // User's role in system
  phone?: string;                   // Optional phone number
  address?: string;                 // Optional address
  avatar?: string;                  // Optional avatar image URL
  isActive: boolean;                // Account status
  createdAt: string;               // Account creation date
  updatedAt: string;               // Last update date
  permissions?: string[];           // Optional permissions array
}

// Enum สำหรับ user roles
type UserRole = 'admin' | 'user' | 'moderator' | 'guest';

// Interface สำหรับ pagination parameters
interface PaginationParams {
  page?: number;                    // Page number (default: 1)
  limit?: number;                   // Items per page (default: 10)
  sort?: string;                    // Sort field
  order?: 'asc' | 'desc';          // Sort order
}

// Interface สำหรับ user search/filter parameters
interface UserFilters extends PaginationParams {
  search?: string;                  // Search term
  role?: UserRole;                  // Filter by role
  isActive?: boolean;               // Filter by status
  createdAfter?: string;           // Filter by creation date
  createdBefore?: string;          // Filter by creation date
}

// Interface สำหรับ user creation data
interface CreateUserData {
  name: string;                     // Required: user name
  email: string;                    // Required: user email
  role: UserRole;                   // Required: user role
  phone?: string;                   // Optional: phone number
  address?: string;                 // Optional: address
  password?: string;                // Optional: initial password
}

// Interface สำหรับ user update data
interface UpdateUserData {
  name?: string;                    // Optional: updated name
  email?: string;                   // Optional: updated email
  role?: UserRole;                  // Optional: updated role
  phone?: string;                   // Optional: updated phone
  address?: string;                 // Optional: updated address
  isActive?: boolean;               // Optional: updated status
}

// Interface สำหรับ paginated user response
interface UserListResponse {
  data: User[];                     // Array of users
  pagination: {                     // Pagination metadata
    page: number;                   // Current page
    limit: number;                  // Items per page
    total: number;                  // Total items
    totalPages: number;             // Total pages
  };
  filters?: UserFilters;            // Applied filters
}

// User Service Object พร้อม TypeScript types
export const userService = {
  // ดึงรายการ users พร้อม pagination และ filtering
  async getUsers(params: UserFilters = {}): Promise<UserListResponse> {
    const queryParams = new URLSearchParams({  // สร้าง URL parameters
      page: '1',                              // Default page
      limit: '10',                            // Default limit
      ...Object.entries(params).reduce((acc, [key, value]) => {
        if (value !== undefined && value !== '') {
          acc[key] = String(value);           // แปลงเป็น string สำหรับ URL
        }
        return acc;
      }, {} as Record<string, string>)
    }).toString();
    
    return apiClient.get<UserListResponse>(`/users?${queryParams}`);
  },

  // ดึงข้อมูล user โดยใช้ ID
  async getUserById(id: number | string): Promise<User> {
    return apiClient.get<User>(`/users/${id}`);  // Type-safe response
  },

  // สร้าง user ใหม่
  async createUser(userData: CreateUserData): Promise<User> {
    return apiClient.post<User>('/users', userData); // ส่งข้อมูล user ใหม่
  },

  // อัพเดท user ทั้งหมด (full update)
  async updateUser(id: number | string, userData: UpdateUserData): Promise<User> {
    return apiClient.put<User>(`/users/${id}`, userData); // อัพเดทข้อมูลทั้งหมด
  },

  // อัพเดท user บางส่วน (partial update)
  async patchUser(id: number | string, updates: Partial<UpdateUserData>): Promise<User> {
    return apiClient.patch<User>(`/users/${id}`, updates); // อัพเดทเฉพาะฟิลด์ที่ส่งมา
  },

  // ลบ user
  async deleteUser(id: number | string): Promise<{ success: boolean; message: string }> {
    return apiClient.delete(`/users/${id}`);     // ลบ user จากระบบ
  },

  // ดึงข้อมูล profile ของ user ที่ login อยู่
  async getProfile(): Promise<User> {
    return apiClient.get<User>('/users/profile'); // ดึงข้อมูล current user
  },

  // อัพเดท profile ของ user ที่ login อยู่
  async updateProfile(profileData: UpdateUserData): Promise<User> {
    return apiClient.put<User>('/users/profile', profileData); // อัพเดท current user
  },

  // อัพโหลด avatar รูปภาพ
  async uploadAvatar(file: File): Promise<{ avatarUrl: string; message: string }> {
    return apiClient.uploadFile('/users/avatar', file); // อัพโหลดรูป avatar
  },

  // ค้นหา users ด้วย search term และ filters
  async searchUsers(
    searchTerm: string, 
    filters: Omit<UserFilters, 'search'> = {} // ไม่รวม search ใน filters
  ): Promise<UserListResponse> {
    const params: UserFilters = {
      search: searchTerm,                     // เพิ่ม search term
      ...filters                              // รวม filters อื่นๆ
    };
    
    const queryString = new URLSearchParams(
      Object.entries(params).reduce((acc, [key, value]) => {
        if (value !== undefined && value !== '') {
          acc[key] = String(value);           // แปลงเป็น string
        }
        return acc;
      }, {} as Record<string, string>)
    ).toString();
    
    return apiClient.get<UserListResponse>(`/users/search?${queryString}`);
  },

  // ดึงรายการ users ที่มี role เฉพาะ
  async getUsersByRole(role: UserRole, params: PaginationParams = {}): Promise<UserListResponse> {
    return this.getUsers({ ...params, role }); // ใช้ getUsers พร้อม role filter
  },

  // เปลี่ยน status ของ user (activate/deactivate)
  async toggleUserStatus(id: number | string): Promise<User> {
    return apiClient.patch<User>(`/users/${id}/toggle-status`, {}); // Toggle active status
  }
};
```

```tsx
// services/authService.ts - Authentication-related API operations
import apiClient, { type ApiResponse } from './api';
import { type User, type UserRole } from './userService';

// Type definitions สำหรับ Authentication data
interface LoginCredentials {
  email: string;                    // User's email for login
  password: string;                 // User's password
  rememberMe?: boolean;             // Optional remember me option
}

// Interface สำหรับ registration data
interface RegisterData {
  name: string;                     // Required: full name
  email: string;                    // Required: email address
  password: string;                 // Required: password
  confirmPassword: string;          // Required: password confirmation
  phone?: string;                   // Optional: phone number
  acceptTerms: boolean;             // Required: terms acceptance
}

// Interface สำหรับ login response
interface LoginResponse {
  success: boolean;                 // Login success status
  token: string;                    // JWT authentication token
  refreshToken: string;             // Refresh token for renewal
  user: User;                       // User information
  expiresIn: number;               // Token expiration time (seconds)
  message?: string;                 // Optional success message
}

// Interface สำหรับ token refresh response
interface TokenRefreshResponse {
  token: string;                    // New JWT token
  refreshToken: string;             // New refresh token
  expiresIn: number;               // New expiration time
}

// Interface สำหรับ password reset request
interface PasswordResetRequest {
  email: string;                    // Email for password reset
}

// Interface สำหรับ password reset confirmation
interface PasswordResetData {
  token: string;                    // Reset token from email
  password: string;                 // New password
  confirmPassword: string;          // Password confirmation
}

// Interface สำหรับ email verification
interface EmailVerificationData {
  token: string;                    // Verification token from email
}

// Interface สำหรับ auth status response
interface AuthStatusResponse {
  isAuthenticated: boolean;         // Authentication status
  user: User | null;               // User data if authenticated
  permissions: string[];            // User permissions
}

// Token management utilities
class TokenManager {
  private static readonly TOKEN_KEY = 'authToken';
  private static readonly REFRESH_TOKEN_KEY = 'refreshToken';
  private static readonly EXPIRY_KEY = 'tokenExpiry';

  // เก็บ authentication tokens
  static setTokens(token: string, refreshToken: string, expiresIn: number): void {
    localStorage.setItem(this.TOKEN_KEY, token);          // เก็บ access token
    localStorage.setItem(this.REFRESH_TOKEN_KEY, refreshToken); // เก็บ refresh token
    
    const expiryTime = Date.now() + (expiresIn * 1000);  // คำนวณเวลาหมดอายุ
    localStorage.setItem(this.EXPIRY_KEY, expiryTime.toString());
  }

  // ดึง access token
  static getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  // ดึง refresh token
  static getRefreshToken(): string | null {
    return localStorage.getItem(this.REFRESH_TOKEN_KEY);
  }

  // ตรวจสอบว่า token หมดอายุหรือยัง
  static isTokenExpired(): boolean {
    const expiry = localStorage.getItem(this.EXPIRY_KEY);
    if (!expiry) return true;
    
    return Date.now() > parseInt(expiry);               // เปรียบเทียบเวลาปัจจุบัน
  }

  // ลบ tokens ทั้งหมด
  static clearTokens(): void {
    localStorage.removeItem(this.TOKEN_KEY);            // ลบ access token
    localStorage.removeItem(this.REFRESH_TOKEN_KEY);    // ลบ refresh token
    localStorage.removeItem(this.EXPIRY_KEY);           // ลบเวลาหมดอายุ
  }
}

// Authentication Service พร้อม comprehensive TypeScript types
export const authService = {
  // User login พร้อม token management
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    const response = await apiClient.post<LoginResponse>('/auth/login', credentials);
    
    // เก็บ authentication tokens ใน localStorage
    if (response.success && response.token) {
      TokenManager.setTokens(
        response.token,                       // Access token
        response.refreshToken,                // Refresh token
        response.expiresIn                    // Expiration time
      );
    }
    
    return response;
  },

  // User registration พร้อม validation
  async register(userData: RegisterData): Promise<ApiResponse<{ user: User; message: string }>> {
    // Validate password confirmation
    if (userData.password !== userData.confirmPassword) {
      throw new Error('Passwords do not match');
    }
    
    const { confirmPassword, ...registrationData } = userData; // ลบ confirmPassword
    
    return apiClient.post('/auth/register', registrationData);
  },

  // User logout พร้อม token cleanup
  async logout(): Promise<void> {
    try {
      // แจ้ง server ให้ invalidate token
      await apiClient.post('/auth/logout', {
        refreshToken: TokenManager.getRefreshToken()     // ส่ง refresh token
      });
    } catch (error) {
      console.warn('Logout API call failed:', error);   // Log warning แต่ไม่ throw error
    } finally {
      // ลบ tokens ทั้งหมดไม่ว่า API จะสำเร็จหรือไม่
      TokenManager.clearTokens();
    }
  },

  // Token refresh พร้อม automatic retry
  async refreshToken(): Promise<TokenRefreshResponse> {
    const refreshToken = TokenManager.getRefreshToken();
    
    if (!refreshToken) {
      throw new Error('No refresh token available');    // ไม่มี refresh token
    }
    
    const response = await apiClient.post<TokenRefreshResponse>('/auth/refresh', {
      refreshToken                                      // ส่ง current refresh token
    });
    
    // อัพเดท tokens ใหม่
    if (response.token) {
      TokenManager.setTokens(
        response.token,                               // New access token
        response.refreshToken,                        // New refresh token
        response.expiresIn                            // New expiration
      );
    }
    
    return response;
  },

  // Forgot password request
  async forgotPassword(email: string): Promise<ApiResponse<{ message: string }>> {
    return apiClient.post('/auth/forgot-password', { email }); // ส่ง email สำหรับ reset
  },

  // Reset password พร้อม validation
  async resetPassword(resetData: PasswordResetData): Promise<ApiResponse<{ message: string }>> {
    // Validate password confirmation
    if (resetData.password !== resetData.confirmPassword) {
      throw new Error('Passwords do not match');
    }
    
    const { confirmPassword, ...requestData } = resetData;  // ลบ confirmPassword
    
    return apiClient.post('/auth/reset-password', requestData);
  },

  // Email verification
  async verifyEmail(verificationData: EmailVerificationData): Promise<ApiResponse<{ message: string }>> {
    return apiClient.post('/auth/verify-email', verificationData); // ยืนยัน email
  },

  // Get current authenticated user info
  async getCurrentUser(): Promise<User> {
    return apiClient.get<User>('/auth/me');             // ดึงข้อมูล current user
  },

  // Check authentication status
  async checkAuthStatus(): Promise<AuthStatusResponse> {
    try {
      // ตรวจสอบว่ามี token และยังไม่หมดอายุ
      if (!TokenManager.getToken() || TokenManager.isTokenExpired()) {
        return {
          isAuthenticated: false,
          user: null,
          permissions: []
        };
      }
      
      const user = await this.getCurrentUser();         // ดึงข้อมูล user จาก server
      
      return {
        isAuthenticated: true,
        user,
        permissions: user.permissions || []
      };
    } catch (error) {
      // Token อาจจะ invalid หรือ expired
      TokenManager.clearTokens();
      return {
        isAuthenticated: false,
        user: null,
        permissions: []
      };
    }
  },

  // Change password สำหรับ authenticated user
  async changePassword(
    currentPassword: string, 
    newPassword: string, 
    confirmPassword: string
  ): Promise<ApiResponse<{ message: string }>> {
    // Validate password confirmation
    if (newPassword !== confirmPassword) {
      throw new Error('New passwords do not match');
    }
    
    return apiClient.post('/auth/change-password', {
      currentPassword,                                  // รหัสผ่านปัจจุบัน
      newPassword                                       // รหัสผ่านใหม่
    });
  }
};

// Export TokenManager สำหรับใช้ใน component อื่น
export { TokenManager };
```

## 3. Custom Hooks for API Operations (TypeScript Implementation)

```tsx
// hooks/useApi.ts - Generic API hook สำหรับ API operations
import { useState, useCallback, useRef } from 'react';
import { ApiError } from '../services/api';

// Type definitions สำหรับ API hook state
interface ApiState<T> {
  data: T | null;                       // Response data
  loading: boolean;                     // Loading state
  error: ApiErrorState | null;          // Error state
}

// Interface สำหรับ error state
interface ApiErrorState {
  message: string;                      // Human-readable error message
  status: number;                       // HTTP status code
  data: any;                           // Additional error data
  code?: string;                       // Error code for specific handling
}

// Type สำหรับ API function
type ApiFunction<T, Args extends any[] = any[]> = (...args: Args) => Promise<T>;

// Interface สำหรับ useApi return value
interface UseApiReturn<T, Args extends any[]> {
  data: T | null;                       // Current data
  loading: boolean;                     // Loading status
  error: ApiErrorState | null;          // Error information
  execute: (...args: Args) => Promise<T>; // Function to execute API call
  reset: () => void;                    // Function to reset state
  cancel: () => void;                   // Function to cancel ongoing request
  isStale: boolean;                     // Whether data might be outdated
}

// Custom API Hook พร้อม TypeScript generics
export const useApi = <T, Args extends any[] = any[]>(
  apiFunction: ApiFunction<T, Args>     // API function to wrap
): UseApiReturn<T, Args> => {
  // State management พร้อม proper types
  const [state, setState] = useState<ApiState<T>>({
    data: null,                         // เริ่มต้นด้วย null data
    loading: false,                     // ไม่ได้ loading
    error: null                         // ไม่มี error
  });

  // Ref สำหรับ cancel functionality
  const cancelTokenRef = useRef<AbortController | null>(null);
  const isStaleRef = useRef<boolean>(false);

  // Execute function พร้อม comprehensive error handling
  const execute = useCallback(
    async (...args: Args): Promise<T> => {
      try {
        // Cancel previous request ถ้ายังมีอยู่
        if (cancelTokenRef.current) {
          cancelTokenRef.current.abort();
        }

        // สร้าง cancel token ใหม่
        cancelTokenRef.current = new AbortController();

        setState(prev => ({             // อัพเดท state เป็น loading
          ...prev,
          loading: true,
          error: null                   // Clear previous errors
        }));

        isStaleRef.current = false;     // รีเซ็ต stale flag

        // Execute API function พร้อม arguments
        const response: T = await apiFunction(...args);

        // ตรวจสอบว่า request ยังไม่ถูก cancel
        if (!cancelTokenRef.current?.signal.aborted) {
          setState({
            data: response,             // เก็บ response data
            loading: false,             // หยุด loading
            error: null                 // Clear error
          });
        }

        return response;                // Return response data
      } catch (err) {
        // ตรวจสอบว่าเป็น cancellation
        if (err instanceof Error && err.name === 'AbortError') {
          return Promise.reject(err);   // Don't update state for cancelled requests
        }

        // จัดการ error types
        let errorState: ApiErrorState;
        
        if (err instanceof ApiError) {
          errorState = {               // API Error
            message: err.message,
            status: err.status,
            data: err.data,
            code: err.data?.code
          };
        } else if (err instanceof TypeError && err.message.includes('fetch')) {
          errorState = {               // Network Error
            message: 'Network connection failed',
            status: 0,
            data: null,
            code: 'NETWORK_ERROR'
          };
        } else {
          errorState = {               // Unknown Error
            message: err instanceof Error ? err.message : 'An unexpected error occurred',
            status: 0,
            data: null,
            code: 'UNKNOWN_ERROR'
          };
        }

        setState({
          data: null,                   // Clear data on error
          loading: false,               // หยุด loading
          error: errorState             // Set error information
        });

        isStaleRef.current = true;      // Mark data as stale
        throw err;                      // Re-throw for caller handling
      } finally {
        cancelTokenRef.current = null;  // Clear cancel token reference
      }
    },
    [apiFunction]                     // Dependency on API function
  );

  // Reset function สำหรับ clearing state
  const reset = useCallback((): void => {
    // Cancel ongoing request
    if (cancelTokenRef.current) {
      cancelTokenRef.current.abort();
      cancelTokenRef.current = null;
    }

    setState({                        // รีเซ็ต state เป็น initial
      data: null,
      loading: false,
      error: null
    });

    isStaleRef.current = false;       // Reset stale flag
  }, []);

  // Cancel function สำหรับ aborting ongoing requests
  const cancel = useCallback((): void => {
    if (cancelTokenRef.current) {
      cancelTokenRef.current.abort(); // Abort current request
      cancelTokenRef.current = null;
      
      setState(prev => ({            // Update loading state
        ...prev,
        loading: false
      }));
    }
  }, []);

  // Return hook interface
  return {
    data: state.data,               // Current data
    loading: state.loading,         // Loading status
    error: state.error,             // Error information
    execute,                        // Execute function
    reset,                          // Reset function
    cancel,                         // Cancel function
    isStale: isStaleRef.current     // Stale data indicator
  };
};
```

```tsx
// hooks/useFetch.ts - Advanced data fetching hook
import { useState, useEffect, useCallback, useRef } from 'react';
import { ApiError } from '../services/api';

// Interface สำหรับ useFetch options
interface UseFetchOptions<T> {
  initialData?: T | null;              // Initial data value
  lazy?: boolean;                      // Whether to fetch immediately
  refetchInterval?: number;            // Auto-refetch interval (ms)
  cacheTime?: number;                  // Cache duration (ms)
  staleTime?: number;                  // Time until data becomes stale (ms)
  enabled?: boolean;                   // Whether fetching is enabled
  onSuccess?: (data: T) => void;       // Success callback
  onError?: (error: ApiErrorState) => void; // Error callback
  retryCount?: number;                 // Number of retry attempts
  retryDelay?: number;                 // Delay between retries (ms)
}

// Interface สำหรับ fetch state
interface FetchState<T> {
  data: T | null;                      // Fetched data
  loading: boolean;                    // Loading status
  error: ApiErrorState | null;         // Error information
  isFetching: boolean;                 // Whether actively fetching
  isStale: boolean;                    // Whether data is stale
  lastFetch: Date | null;             // Last successful fetch time
}

// Interface สณหรับ useFetch return value
interface UseFetchReturn<T> extends FetchState<T> {
  refetch: () => Promise<T>;           // Manual refetch function
  cancel: () => void;                  // Cancel ongoing fetch
  reset: () => void;                   // Reset to initial state
}

// Advanced Fetch Hook พร้อม caching และ auto-refetch
export const useFetch = <T, Args extends any[] = any[]>(
  apiFunction: (...args: Args) => Promise<T>, // API function to call
  dependencies: Args = [] as any,             // Dependencies for auto-fetch
  options: UseFetchOptions<T> = {}            // Configuration options
): UseFetchReturn<T> => {
  // Extract options พร้อม defaults
  const {
    initialData = null,
    lazy = false,
    refetchInterval,
    cacheTime = 5 * 60 * 1000,        // 5 minutes default cache
    staleTime = 1 * 60 * 1000,         // 1 minute default stale time
    enabled = true,
    onSuccess,
    onError,
    retryCount = 0,
    retryDelay = 1000
  } = options;

  // State management
  const [state, setState] = useState<FetchState<T>>({
    data: initialData,                   // เริ่มต้นด้วย initial data
    loading: !lazy && enabled,           // Loading ถ้าไม่เป็น lazy mode
    error: null,
    isFetching: false,
    isStale: false,
    lastFetch: null
  });

  // Refs สำหรับ managing intervals and cancellation
  const cancelTokenRef = useRef<AbortController | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const retryTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const cacheRef = useRef<{ data: T; timestamp: number } | null>(null);
  const currentRetryCount = useRef<number>(0);

  // ตรวจสอบ cache validity
  const isCacheValid = useCallback((): boolean => {
    if (!cacheRef.current) return false;
    
    const now = Date.now();
    const cacheAge = now - cacheRef.current.timestamp;
    
    return cacheAge < cacheTime;        // Cache ยังไม่หมดอายุ
  }, [cacheTime]);

  // ตรวจสอบ data staleness
  const isDataStale = useCallback((): boolean => {
    if (!state.lastFetch) return true;
    
    const now = Date.now();
    const dataAge = now - state.lastFetch.getTime();
    
    return dataAge > staleTime;         // Data เก่ากว่า stale time
  }, [state.lastFetch, staleTime]);

  // Fetch data function พร้อม retry logic
  const fetchData = useCallback(
    async (...args: Args): Promise<T> => {
      // ตรวจสอบ cache ก่อน
      if (isCacheValid() && currentRetryCount.current === 0) {
        const cachedData = cacheRef.current!.data;
        setState(prev => ({
          ...prev,
          data: cachedData,
          loading: false,
          error: null,
          isStale: isDataStale()
        }));
        return cachedData;
      }

      try {
        // Cancel previous request
        if (cancelTokenRef.current) {
          cancelTokenRef.current.abort();
        }

        cancelTokenRef.current = new AbortController();

        setState(prev => ({           // Set fetching state
          ...prev,
          isFetching: true,
          error: null
        }));

        // Execute API call
        const response: T = await apiFunction(...args);

        if (!cancelTokenRef.current?.signal.aborted) {
          const now = new Date();
          
          // Update cache
          cacheRef.current = {
            data: response,
            timestamp: Date.now()
          };

          setState({
            data: response,           // Set response data
            loading: false,
            error: null,
            isFetching: false,
            isStale: false,
            lastFetch: now
          });

          currentRetryCount.current = 0; // Reset retry count

          // Call success callback
          if (onSuccess) {
            onSuccess(response);
          }
        }

        return response;
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          return Promise.reject(err);
        }

        // Handle errors พร้อม retry logic
        let errorState: ApiErrorState;
        
        if (err instanceof ApiError) {
          errorState = {
            message: err.message,
            status: err.status,
            data: err.data,
            code: err.data?.code
          };
        } else {
          errorState = {
            message: err instanceof Error ? err.message : 'Network error',
            status: 0,
            data: null,
            code: 'FETCH_ERROR'
          };
        }

        // Retry logic
        if (currentRetryCount.current < retryCount) {
          currentRetryCount.current++;
          
          retryTimeoutRef.current = setTimeout(() => {
            fetchData(...args);       // Retry after delay
          }, retryDelay * currentRetryCount.current); // Exponential backoff
          
          return Promise.reject(err);
        }

        setState(prev => ({
          ...prev,
          loading: false,
          error: errorState,
          isFetching: false,
          isStale: true
        }));

        currentRetryCount.current = 0; // Reset retry count

        // Call error callback
        if (onError) {
          onError(errorState);
        }

        throw err;
      }
    },
    [apiFunction, isCacheValid, isDataStale, retryCount, retryDelay, onSuccess, onError]
  );

  // Manual refetch function
  const refetch = useCallback((): Promise<T> => {
    currentRetryCount.current = 0;    // Reset retry count
    return fetchData(...dependencies);
  }, [fetchData, dependencies]);

  // Cancel ongoing fetch
  const cancel = useCallback((): void => {
    if (cancelTokenRef.current) {
      cancelTokenRef.current.abort();
      cancelTokenRef.current = null;
    }
    
    if (retryTimeoutRef.current) {
      clearTimeout(retryTimeoutRef.current);
      retryTimeoutRef.current = null;
    }

    setState(prev => ({
      ...prev,
      loading: false,
      isFetching: false
    }));
  }, []);

  // Reset to initial state
  const reset = useCallback((): void => {
    cancel();                         // Cancel ongoing operations
    cacheRef.current = null;          // Clear cache
    currentRetryCount.current = 0;    // Reset retry count
    
    setState({
      data: initialData,
      loading: false,
      error: null,
      isFetching: false,
      isStale: false,
      lastFetch: null
    });
  }, [cancel, initialData]);

  // Auto-fetch effect
  useEffect(() => {
    if (!enabled) return;
    if (lazy) return;
    if (!dependencies.every(dep => dep !== undefined)) return;

    fetchData(...dependencies);
  }, [enabled, lazy, fetchData, ...dependencies]);

  // Auto-refetch interval effect
  useEffect(() => {
    if (!refetchInterval || !enabled) return;

    intervalRef.current = setInterval(() => {
      if (!state.isFetching) {        // ไม่ refetch ถ้ากำลัง fetching
        fetchData(...dependencies);
      }
    }, refetchInterval);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [refetchInterval, enabled, state.isFetching, fetchData, dependencies]);

  // Cleanup effect
  useEffect(() => {
    return () => {
      cancel();                       // Cleanup on unmount
    };
  }, [cancel]);

  return {
    ...state,                         // Spread current state
    isStale: state.isStale || isDataStale(), // Update stale status
    refetch,                          // Manual refetch
    cancel,                           // Cancel function
    reset                             // Reset function
  };
};

// Bonus: Infinite Query Hook สำหรับ pagination
export const useInfiniteQuery = <T extends { pagination?: { hasNextPage?: boolean } }>(
  apiFunction: (page: number, ...args: any[]) => Promise<T>,
  dependencies: any[] = [],
  options: UseFetchOptions<T[]> = {}
) => {
  const [pages, setPages] = useState<T[]>([]);    // Array of page data
  const [hasNextPage, setHasNextPage] = useState<boolean>(true);
  const [isFetchingNextPage, setIsFetchingNextPage] = useState<boolean>(false);
  
  const currentPageRef = useRef<number>(1);       // Track current page

  // Fetch next page function
  const fetchNextPage = useCallback(async (): Promise<T> => {
    if (!hasNextPage || isFetchingNextPage) {
      throw new Error('No more pages to fetch');
    }

    setIsFetchingNextPage(true);
    
    try {
      const response = await apiFunction(currentPageRef.current, ...dependencies);
      
      setPages(prev => [...prev, response]);      // เพิ่ม page ใหม่
      setHasNextPage(response.pagination?.hasNextPage ?? false);
      currentPageRef.current++;
      
      return response;
    } finally {
      setIsFetchingNextPage(false);
    }
  }, [apiFunction, dependencies, hasNextPage, isFetchingNextPage]);

  const reset = useCallback(() => {
    setPages([]);                                 // Clear all pages
    setHasNextPage(true);
    setIsFetchingNextPage(false);
    currentPageRef.current = 1;
  }, []);

  return {
    data: pages,                                  // All pages data
    hasNextPage,                                  // Whether more pages available
    isFetchingNextPage,                          // Loading state for next page
    fetchNextPage,                               // Function to fetch next page
    reset                                        // Reset pagination
  };
};
```

### แผนผังการทำงาน Custom Hooks Architecture
```
Custom Hooks Data Flow:
┌─────────────────────────────────────────────────────────────┐
│                    React Component                          │
├─────────────────────────────────────────────────────────────┤
│ const { data, loading, error, execute } = useApi(apiFunc)   │
│ const { data, refetch } = useFetch(apiFunc, [deps])        │
└─────────────────────────────────────────────────────────────┘
           ↓ Hook Call
┌─────────────────────────────────────────────────────────────┐
│                    Custom Hook Layer                       │
├─────────────────────────────────────────────────────────────┤
│ State Management:                                          │
│ • useState() - data, loading, error states               │
│ • useCallback() - memoized functions                      │
│ • useRef() - cancel tokens, intervals                     │
│ • useEffect() - auto-fetch, cleanup                       │
│                                                            │
│ Features:                                                  │
│ • Request cancellation (AbortController)                  │
│ • Caching (timestamp-based validation)                   │
│ • Retry logic (exponential backoff)                      │
│ • Auto-refetch (interval-based)                          │
│ • Stale data detection                                    │
└─────────────────────────────────────────────────────────────┘
           ↓ API Call
┌─────────────────────────────────────────────────────────────┐
│                   Service Layer                            │
├─────────────────────────────────────────────────────────────┤
│ • userService.getUsers()                                  │
│ • authService.login()                                     │
│ • productService.search()                                │
└─────────────────────────────────────────────────────────────┘
           ↓ HTTP Request
┌─────────────────────────────────────────────────────────────┐
│                  API Client                               │
├─────────────────────────────────────────────────────────────┤
│ • Authentication header injection                         │
│ • Request/response transformation                        │
│ • Error handling and classification                      │
└─────────────────────────────────────────────────────────────┘

Hook Usage Patterns:
┌─────────────────────────────────────────────────────────────┐
│                    Hook Selection Guide                    │
├─────────────────────────────────────────────────────────────┤
│ useApi():                                                  │
│ • Manual API calls (form submissions, button clicks)     │
│ • One-time operations (create, update, delete)           │
│ • User-triggered actions                                 │
│                                                            │
│ useFetch():                                                │
│ • Auto-fetch data on component mount                     │
│ • Data that depends on props/state                       │
│ • Caching and background refresh needed                  │
│                                                            │
│ useInfiniteQuery():                                        │
│ • Paginated data loading                                 │
│ • Infinite scroll implementations                        │
│ • Load more functionality                                │
└─────────────────────────────────────────────────────────────┘
```

## 4. React Components with HTTP Requests

```jsx
// components/UserList.jsx
import React, { useState, useEffect } from 'react';
import { userService } from '../services/userService';
import { useApi } from '../hooks/useApi';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [filters, setFilters] = useState({
    page: 1,
    limit: 10,
    search: '',
    role: ''
  });

  // API hooks
  const { 
    data: fetchedUsers, 
    loading: fetchLoading, 
    error: fetchError, 
    execute: fetchUsers 
  } = useApi(userService.getUsers);

  const { 
    loading: deleteLoading, 
    execute: deleteUser 
  } = useApi(userService.deleteUser);

  // Fetch users on component mount and filter changes
  useEffect(() => {
    loadUsers();
  }, [filters]);

  const loadUsers = async () => {
    try {
      const response = await fetchUsers(filters);
      setUsers(response.data || response);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters, page: 1 }));
  };

  const handleDelete = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) {
      return;
    }

    try {
      await deleteUser(userId);
      // Remove user from local state
      setUsers(prevUsers => prevUsers.filter(user => user.id !== userId));
      
      // Show success message
      alert('User deleted successfully');
    } catch (error) {
      console.error('Delete failed:', error);
      alert('Failed to delete user');
    }
  };

  const handlePageChange = (newPage) => {
    setFilters(prev => ({ ...prev, page: newPage }));
  };

  if (fetchLoading && users.length === 0) {
    return <LoadingSpinner message="Loading users..." />;
  }

  return (
    <div className="user-list">
      <div className="page-header">
        <h1>User Management</h1>
        <button className="btn-primary">Add New User</button>
      </div>

      {/* Filters */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search users..."
          value={filters.search}
          onChange={(e) => handleFilterChange({ search: e.target.value })}
        />
        
        <select
          value={filters.role}
          onChange={(e) => handleFilterChange({ role: e.target.value })}
        >
          <option value="">All Roles</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
          <option value="moderator">Moderator</option>
        </select>

        <select
          value={filters.limit}
          onChange={(e) => handleFilterChange({ limit: parseInt(e.target.value) })}
        >
          <option value={10}>10 per page</option>
          <option value={25}>25 per page</option>
          <option value={50}>50 per page</option>
        </select>
      </div>

      {/* Error Display */}
      {fetchError && (
        <ErrorMessage 
          message={fetchError.message}
          onRetry={loadUsers}
        />
      )}

      {/* Users Table */}
      <div className="table-container">
        <table className="users-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>
                  <div className="user-info">
                    <img 
                      src={user.avatar || '/default-avatar.png'} 
                      alt={user.name}
                      className="user-avatar-small" 
                    />
                    <span>{user.name}</span>
                  </div>
                </td>
                <td>{user.email}</td>
                <td>
                  <span className={`role-badge role-${user.role}`}>
                    {user.role}
                  </span>
                </td>
                <td>
                  <span className={`status-badge ${user.isActive ? 'active' : 'inactive'}`}>
                    {user.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                <td>
                  <div className="actions">
                    <button 
                      className="btn-edit"
                      onClick={() => handleEdit(user.id)}
                    >
                      Edit
                    </button>
                    <button 
                      className="btn-delete"
                      onClick={() => handleDelete(user.id)}
                      disabled={deleteLoading}
                    >
                      {deleteLoading ? 'Deleting...' : 'Delete'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {users.length === 0 && !fetchLoading && (
          <div className="empty-state">
            <p>No users found</p>
          </div>
        )}
      </div>

      {/* Loading Overlay */}
      {fetchLoading && users.length > 0 && (
        <div className="loading-overlay">
          <LoadingSpinner size="small" />
        </div>
      )}

      {/* Pagination */}
      <div className="pagination">
        <button 
          disabled={filters.page === 1}
          onClick={() => handlePageChange(filters.page - 1)}
        >
          Previous
        </button>
        
        <span>Page {filters.page}</span>
        
        <button 
          onClick={() => handlePageChange(filters.page + 1)}
          disabled={users.length < filters.limit}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default UserList;
```

## 5. Form Component with API Integration

```jsx
// components/UserForm.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { userService } from '../services/userService';
import { useApi } from '../hooks/useApi';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';

const UserForm = ({ mode = 'create' }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'user',
    phone: '',
    address: ''
  });
  
  const [validationErrors, setValidationErrors] = useState({});
  const [avatar, setAvatar] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);

  // API hooks
  const { 
    data: user, 
    loading: fetchLoading, 
    execute: fetchUser 
  } = useApi(userService.getUserById);

  const { 
    loading: saveLoading, 
    error: saveError,
    execute: saveUser 
  } = useApi(mode === 'create' ? userService.createUser : userService.updateUser);

  const { 
    loading: uploadLoading,
    execute: uploadAvatar 
  } = useApi(userService.uploadAvatar);

  // Load user data for edit mode
  useEffect(() => {
    if (mode === 'edit' && id) {
      loadUser();
    }
  }, [mode, id]);

  const loadUser = async () => {
    try {
      const userData = await fetchUser(id);
      setFormData({
        name: userData.name || '',
        email: userData.email || '',
        role: userData.role || 'user',
        phone: userData.phone || '',
        address: userData.address || ''
      });
      setAvatarPreview(userData.avatar);
    } catch (error) {
      console.error('Failed to load user:', error);
      alert('Failed to load user data');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear validation error when user starts typing
    if (validationErrors[name]) {
      setValidationErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatar(file);
      
      // Create preview URL
      const reader = new FileReader();
      reader.onload = (e) => setAvatarPreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const errors = {};
    
    if (!formData.name.trim()) {
      errors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Email is invalid';
    }
    
    if (!formData.role) {
      errors.role = 'Role is required';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      let savedUser;
      
      if (mode === 'create') {
        savedUser = await saveUser(formData);
      } else {
        savedUser = await saveUser(id, formData);
      }

      // Upload avatar if provided
      if (avatar && savedUser.id) {
        try {
          await uploadAvatar(avatar);
        } catch (uploadError) {
          console.error('Avatar upload failed:', uploadError);
          // Don't block the form submission for avatar upload failure
        }
      }

      // Show success message
      alert(`User ${mode === 'create' ? 'created' : 'updated'} successfully`);
      
      // Navigate back to user list
      navigate('/users');
    } catch (error) {
      console.error('Save failed:', error);
      
      // Handle validation errors from server
      if (error.status === 400 && error.data?.errors) {
        setValidationErrors(error.data.errors);
      }
    }
  };

  if (fetchLoading) {
    return <LoadingSpinner message="Loading user data..." />;
  }

  return (
    <div className="user-form">
      <div className="page-header">
        <h1>{mode === 'create' ? 'Create New User' : 'Edit User'}</h1>
        <button 
          className="btn-secondary"
          onClick={() => navigate('/users')}
        >
          Back to Users
        </button>
      </div>

      {saveError && (
        <ErrorMessage 
          message={saveError.message}
          details={saveError.data}
        />
      )}

      <form onSubmit={handleSubmit} className="form">
        {/* Avatar Upload */}
        <div className="form-group">
          <label>Profile Picture</label>
          <div className="avatar-upload">
            {avatarPreview && (
              <img 
                src={avatarPreview} 
                alt="Avatar preview" 
                className="avatar-preview" 
              />
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              disabled={uploadLoading}
            />
            {uploadLoading && <span>Uploading...</span>}
          </div>
        </div>

        {/* Name */}
        <div className="form-group">
          <label htmlFor="name">Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className={validationErrors.name ? 'error' : ''}
          />
          {validationErrors.name && (
            <span className="error-message">{validationErrors.name}</span>
          )}
        </div>

        {/* Email */}
        <div className="form-group">
          <label htmlFor="email">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className={validationErrors.email ? 'error' : ''}
          />
          {validationErrors.email && (
            <span className="error-message">{validationErrors.email}</span>
          )}
        </div>

        {/* Role */}
        <div className="form-group">
          <label htmlFor="role">Role *</label>
          <select
            id="role"
            name="role"
            value={formData.role}
            onChange={handleInputChange}
            className={validationErrors.role ? 'error' : ''}
          >
            <option value="user">User</option>
            <option value="moderator">Moderator</option>
            <option value="admin">Admin</option>
          </select>
          {validationErrors.role && (
            <span className="error-message">{validationErrors.role}</span>
          )}
        </div>

        {/* Phone */}
        <div className="form-group">
          <label htmlFor="phone">Phone</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
          />
        </div>

        {/* Address */}
        <div className="form-group">
          <label htmlFor="address">Address</label>
          <textarea
            id="address"
            name="address"
            value={formData.address}
            onChange={handleInputChange}
            rows={3}
          />
        </div>

        {/* Submit Buttons */}
        <div className="form-actions">
          <button
            type="submit"
            className="btn-primary"
            disabled={saveLoading}
          >
            {saveLoading 
              ? `${mode === 'create' ? 'Creating' : 'Updating'}...` 
              : `${mode === 'create' ? 'Create' : 'Update'} User`
            }
          </button>
          
          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate('/users')}
            disabled={saveLoading}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserForm;
```

## 6. Real-time Updates with WebSockets

```jsx
// hooks/useWebSocket.js
import { useState, useEffect, useRef } from 'react';

export const useWebSocket = (url, options = {}) => {
  const [socket, setSocket] = useState(null);
  const [lastMessage, setLastMessage] = useState(null);
  const [readyState, setReadyState] = useState(0);
  const [connectionError, setConnectionError] = useState(null);
  const reconnectTimeoutRef = useRef(null);
  const reconnectAttempts = useRef(0);

  const maxReconnectAttempts = options.maxReconnectAttempts || 5;
  const reconnectInterval = options.reconnectInterval || 3000;

  useEffect(() => {
    connect();
    
    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (socket) {
        socket.close();
      }
    };
  }, [url]);

  const connect = () => {
    try {
      const ws = new WebSocket(url);
      
      ws.onopen = () => {
        console.log('WebSocket connected');
        setReadyState(1);
        setConnectionError(null);
        reconnectAttempts.current = 0;
        
        if (options.onOpen) {
          options.onOpen();
        }
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          setLastMessage(data);
          
          if (options.onMessage) {
            options.onMessage(data);
          }
        } catch (error) {
          console.error('Error parsing WebSocket message:', error);
        }
      };

      ws.onclose = (event) => {
        console.log('WebSocket disconnected:', event.code, event.reason);
        setReadyState(0);
        
        if (options.onClose) {
          options.onClose(event);
        }

        // Attempt to reconnect
        if (reconnectAttempts.current < maxReconnectAttempts) {
          reconnectAttempts.current++;
          reconnectTimeoutRef.current = setTimeout(() => {
            connect();
          }, reconnectInterval);
        } else {
          setConnectionError('Max reconnection attempts reached');
        }
      };

      ws.onerror = (error) => {
        console.error('WebSocket error:', error);
        setConnectionError('Connection failed');
        
        if (options.onError) {
          options.onError(error);
        }
      };

      setSocket(ws);
    } catch (error) {
      setConnectionError('Failed to create WebSocket connection');
    }
  };

  const sendMessage = (message) => {
    if (socket && readyState === 1) {
      socket.send(JSON.stringify(message));
    } else {
      console.warn('WebSocket is not connected');
    }
  };

  const reconnect = () => {
    if (socket) {
      socket.close();
    }
    reconnectAttempts.current = 0;
    connect();
  };

  return {
    socket,
    lastMessage,
    readyState,
    connectionError,
    sendMessage,
    reconnect
  };
};
```

## 7. Error Handling และ Loading States

```jsx
// components/LoadingSpinner.jsx
import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = ({ 
  size = 'medium', 
  message = 'Loading...', 
  overlay = false 
}) => {
  return (
    <div className={`loading-spinner ${overlay ? 'overlay' : ''}`}>
      <div className={`spinner ${size}`}></div>
      {message && <p className="loading-message">{message}</p>}
    </div>
  );
};

export default LoadingSpinner;
```

```jsx
// components/ErrorMessage.jsx
import React from 'react';
import './ErrorMessage.css';

const ErrorMessage = ({ 
  message, 
  details, 
  onRetry, 
  onDismiss 
}) => {
  return (
    <div className="error-message">
      <div className="error-content">
        <h3>⚠️ Error</h3>
        <p>{message}</p>
        
        {details && (
          <details className="error-details">
            <summary>More details</summary>
            <pre>{JSON.stringify(details, null, 2)}</pre>
          </details>
        )}
      </div>
      
      <div className="error-actions">
        {onRetry && (
          <button onClick={onRetry} className="btn-retry">
            Retry
          </button>
        )}
        
        {onDismiss && (
          <button onClick={onDismiss} className="btn-dismiss">
            Dismiss
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorMessage;
```

## สรุปแนวคิด HTTP Requests

### ขั้นตอนการทำงาน
1. **Setup HTTP Client**: กำหนดค่าพื้นฐานสำหรับการเชื่อมต่อ API
2. **Create Service Modules**: แยก API calls ตาม feature
3. **Custom Hooks**: สร้าง reusable logic สำหรับ API operations
4. **Error Handling**: จัดการ errors และ loading states
5. **Authentication**: จัดการ tokens และ security headers
6. **Real-time Updates**: ใช้ WebSockets สำหรับ live data

### Best Practices
- **Error Handling**: ตรวจสอบ HTTP status codes และ response format
- **Loading States**: แสดง loading indicators ระหว่างรอ response
- **Caching**: เก็บข้อมูลที่ fetch แล้วใน state หรือ cache
- **Retry Logic**: ลองใหม่เมื่อ request ล้มเหลว
- **Authentication**: ส่ง auth tokens ในทุก request ที่ต้องการ
- **Validation**: ตรวจสอบข้อมูลก่อนส่ง request