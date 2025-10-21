# คำศัพท์ทั่วไป Web Development (Part 2)

## Advanced Web Development Concepts

### State Management
- **State**: สถานะของข้อมูลในแอปพลิเคชัน
- **Global State**: สถานะที่แชร์ทั่วทั้งแอปพลิเคชัน
- **Local State**: สถานะภายใน component เดียว
- **Redux**: State management library สำหรับ JavaScript apps
- **Context API**: Built-in React solution สำหรับ state sharing
- **Store**: ที่เก็บ global state
- **Reducer**: Pure function ที่กำหนดว่า state จะเปลี่ยนอย่างไร
- **Action**: Object ที่อธิบายการเปลี่ยนแปลงที่เกิดขึ้น
- **Dispatch**: การส่ง action ไปยัง reducer

### React Ecosystem
- **JSX**: JavaScript XML - syntax extension สำหรับ React
- **Virtual DOM**: การแสดงของ DOM ในหน่วยความจำ
- **Reconciliation**: กระบวนการ diff และ update Virtual DOM
- **Hook**: Function ที่ให้เราใช้ React features ใน functional components
- **Higher-Order Component (HOC)**: Function ที่รับ component และคืน enhanced component
- **Render Props**: เทคนิคการแชร์โค้ดระหว่าง components
- **Fragment**: วิธีการ group elements โดยไม่สร้าง DOM node เพิ่ม

### Routing และ Navigation
- **Routing**: การจัดการ URL และ navigation ในแอปพลิเคชัน
- **SPA (Single Page Application)**: แอปที่ทำงานในหน้าเดียว
- **Client-side Routing**: การ routing ที่เกิดขึ้นใน browser
- **Route Parameters**: ตัวแปรใน URL path
- **Query Parameters**: พารามิเตอร์ที่ส่งผ่าน URL
- **History API**: Browser API สำหรับจัดการ navigation history
- **Protected Route**: Route ที่ต้อง authentication ก่อนเข้าถึง

### HTTP และ API
- **HTTP (HyperText Transfer Protocol)**: Protocol สำหรับสื่อสาร web
- **HTTPS**: HTTP แบบ secure ด้วย encryption
- **Request**: ข้อมูลที่ client ส่งไปยัง server
- **Response**: ข้อมูลที่ server ตอบกลับมาหา client
- **Headers**: ข้อมูล metadata ของ HTTP request/response
- **Body**: เนื้อหาของ HTTP request/response
- **Status Code**: รหัสที่แสดงสถานะของ HTTP response
- **CORS (Cross-Origin Resource Sharing)**: กลไกที่ให้ web pages เข้าถึง resources จาก origin อื่น

### Authentication และ Security
- **Authentication**: การยืนยันตัวตนของผู้ใช้
- **Authorization**: การกำหนดสิทธิ์การเข้าถึง
- **JWT (JSON Web Token)**: มาตรฐานสำหรับส่งข้อมูลระหว่าง parties
- **Session**: ช่วงเวลาที่ user login อยู่ในระบบ
- **Cookie**: ข้อมูลเล็กๆ ที่เก็บใน browser
- **Local Storage**: ที่เก็บข้อมูลใน browser แบบ persistent
- **Session Storage**: ที่เก็บข้อมูลใน browser แบบ temporary
- **CSRF (Cross-Site Request Forgery)**: การโจมตีที่หลอกให้ user ทำ actions ไม่พึงประสงค์
- **XSS (Cross-Site Scripting)**: การโจมตีด้วย malicious scripts

## แผนผังแนวคิด Advanced Concepts

```
Modern Web Application
├── Frontend Architecture
│   ├── Component-Based
│   │   ├── React Components
│   │   ├── Props & State
│   │   └── Component Lifecycle
│   ├── State Management
│   │   ├── Local State (useState)
│   │   ├── Context API
│   │   ├── Redux/Redux Toolkit
│   │   └── External Libraries (Zustand, Jotai)
│   └── Routing
│       ├── React Router
│       ├── Route Protection
│       └── Dynamic Routes
├── Backend Architecture
│   ├── API Design
│   │   ├── RESTful APIs
│   │   ├── GraphQL
│   │   └── WebSockets
│   ├── Authentication
│   │   ├── JWT Tokens
│   │   ├── OAuth
│   │   └── Session Management
│   └── Database Integration
│       ├── SQL Databases
│       ├── NoSQL Databases
│       └── ORM/ODM
└── Communication
    ├── HTTP Requests
    ├── Error Handling
    ├── Loading States
    └── Real-time Updates
```

## JavaScript ES6+ Features

### Arrow Functions (TypeScript Implementation)
```typescript
// ประเภทของฟังก์ชันใน TypeScript
type MathOperation = (a: number, b: number) => number; // Type definition สำหรับฟังก์ชันคณิตศาสตร์
type DataProcessor<T> = (data: T[]) => T[]; // Generic type สำหรับประมวลผลข้อมูล

// Traditional function with types
function add(a: number, b: number): number { // กำหนด type ของ parameter และ return value
  return a + b; // คืนค่าผลรวม
}

// Arrow function with explicit types
const addArrow: MathOperation = (a: number, b: number): number => a + b; // Arrow function แบบ inline

// Arrow function with generic types
const processData: DataProcessor<number> = (data: number[]): number[] => {
  const processed: number[] = data.map((item: number) => item * 2); // คูณแต่ละ element ด้วย 2
  return processed.filter((item: number) => item > 10); // กรองเฉพาะค่าที่มากกว่า 10
};

// Advanced: Higher-order function with generics
const createProcessor = <T>(multiplier: number) => {
  return (data: T[]): T[] => {
    return data.map((item: any) => (item as number) * multiplier) as T[];
  };
};
```

#### แผนผังการทำงาน Arrow Functions
```
Arrow Function Workflow:
┌─────────────────────────────────────────────┐
│               Function Types                │
├─────────────────────────────────────────────┤
│ 1. Basic Arrow: (a, b) => a + b           │
│ 2. Block Arrow: (data) => { ... }         │
│ 3. Generic Arrow: <T>(data: T[]) => T[]   │
└─────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────┐
│            Type Checking                    │
├─────────────────────────────────────────────┤
│ • Parameter types validation               │
│ • Return type inference                    │
│ • Generic constraints                      │
└─────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────┐
│           Execution Flow                    │
├─────────────────────────────────────────────┤
│ Input → Type Check → Execute → Return      │
└─────────────────────────────────────────────┘
```

### Destructuring (TypeScript Implementation)
```typescript
// Interface definitions สำหรับ type safety
interface User {
  name: string;
  age: number;
  email: string;
  address?: { // Optional property
    street: string;
    city: string;
  };
}

interface Color {
  name: string;
  hex: string;
}

// Object destructuring with types
const user: User = { // กำหนด type ให้กับ object
  name: 'John', 
  age: 30, 
  email: 'john@example.com' 
};

const { name, age, email }: { name: string; age: number; email: string } = user; // Destructuring พร้อม type annotation

// Array destructuring with specific types
const colors: string[] = ['red', 'green', 'blue']; // Array ของ string
const [primary, secondary, tertiary]: [string, string, string] = colors; // Tuple destructuring

// Advanced array destructuring with rest operator
const numbers: number[] = [1, 2, 3, 4, 5];
const [first, second, ...rest]: [number, number, ...number[]] = numbers; // Rest parameters

// Function parameter destructuring with interface
const greetUser = ({ name, age }: User): void => { // ใช้ interface เป็น parameter type
  console.log(`Hello ${name}, you are ${age} years old`); // Template literal output
};

// Advanced: Destructuring with default values and type guards
const processUserData = ({ 
  name, 
  age, 
  email, 
  address = { street: 'Unknown', city: 'Unknown' } // Default value
}: User): string => {
  return `${name} (${age}) - ${email} - ${address.street}, ${address.city}`;
};

// Nested destructuring
interface ApiResponse<T> {
  data: T;
  status: {
    code: number;
    message: string;
  };
}

const handleApiResponse = <T>({
  data,
  status: { code, message } // Nested destructuring
}: ApiResponse<T>): void => {
  console.log(`Status: ${code} - ${message}`);
  console.log('Data:', data);
};
```

#### แผนผังการทำงาน Destructuring
```
Destructuring Process Flow:
┌─────────────────────────────────────────────┐
│            Source Data                      │
├─────────────────────────────────────────────┤
│ Object: { name, age, email }               │
│ Array: [item1, item2, item3]              │
│ Function Params: ({ prop1, prop2 })       │
└─────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────┐
│         Type Validation                     │
├─────────────────────────────────────────────┤
│ • Interface matching                       │
│ • Property existence check                 │
│ • Type compatibility                       │
└─────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────┐
│        Variable Assignment                  │
├─────────────────────────────────────────────┤
│ • Extract properties                       │
│ • Apply default values                     │
│ • Create new variables                     │
└─────────────────────────────────────────────┘
```

### Spread Operator (TypeScript Implementation)
```typescript
// Type definitions สำหรับ Spread operations
type NumberArray = number[];
type UserProfile = {
  name: string;
  age: number;
  city?: string;
  hobbies?: string[];
};

// Array spread with types
const arr1: NumberArray = [1, 2, 3]; // กำหนด type เป็น number array
const arr2: NumberArray = [4, 5, 6]; // array ที่สอง
const combined: NumberArray = [...arr1, ...arr2]; // รวม array ด้วย spread operator

// Generic array spread function
const mergeArrays = <T>(arr1: T[], arr2: T[]): T[] => {
  return [...arr1, ...arr2]; // Generic function สำหรับรวม array
};

// Object spread with interface
const original: UserProfile = { // Object ต้นฉบับ
  name: 'John', 
  age: 30 
};

const updated: UserProfile = { // Object ที่อัพเดทแล้ว
  ...original,        // Copy properties จาก original
  age: 31,           // Override age property
  city: 'New York'   // เพิ่ม property ใหม่
};

// Advanced: Conditional spread
const createUserProfile = (
  base: UserProfile, 
  additionalInfo?: Partial<UserProfile> // Partial type ทำให้ properties เป็น optional
): UserProfile => {
  return {
    ...base,
    ...(additionalInfo && additionalInfo) // Conditional spread
  };
};

// Function arguments spread
const numbers: NumberArray = [1, 2, 3, 4, 5]; // Array ของตัวเลข
const max: number = Math.max(...numbers); // Spread array เป็น arguments

// Rest parameters in function
const calculateSum = (...nums: number[]): number => { // Rest parameters
  return nums.reduce((sum, num) => sum + num, 0); // คำนวณผลรวม
};

// Advanced: Object merging with type safety
interface BaseConfig {
  apiUrl: string;
  timeout: number;
}

interface DevConfig extends BaseConfig {
  debug: boolean;
  logLevel: 'info' | 'warn' | 'error';
}

const baseConfig: BaseConfig = {
  apiUrl: 'https://api.example.com',
  timeout: 5000
};

const devConfig: DevConfig = {
  ...baseConfig, // Spread base configuration
  debug: true,   // Development specific
  logLevel: 'info'
};
```

#### แผนผังการทำงาน Spread Operator
```
Spread Operator Workflow:
┌─────────────────────────────────────────────┐
│            Input Sources                    │
├─────────────────────────────────────────────┤
│ • Arrays: [1, 2, 3] + [4, 5, 6]          │
│ • Objects: {a: 1} + {b: 2}                │
│ • Function Args: func(...args)            │
└─────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────┐
│         Type Checking                       │
├─────────────────────────────────────────────┤
│ • Compatible types validation              │
│ • Generic constraints                      │
│ • Property merging rules                   │
└─────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────┐
│           Spread Operation                  │
├─────────────────────────────────────────────┤
│ Array: [...arr1, ...arr2]                 │
│ Object: {...obj1, ...obj2}                │
│ Function: func(...args)                    │
└─────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────┐
│         Result Creation                     │
├─────────────────────────────────────────────┤
│ • New array/object instance                │
│ • Merged properties                        │
│ • Type-safe output                         │
└─────────────────────────────────────────────┘
```

### Template Literals (TypeScript Implementation)
```typescript
// Type definitions for template literal usage
type TemplateString = string;
type HTMLString = string;
type UserInfo = {
  name: string;
  age: number;
  role: 'admin' | 'user' | 'guest'; // Union type
};

// Basic template literals with types
const name: string = 'John'; // ชื่อผู้ใช้
const age: number = 30;      // อายุผู้ใช้

// Simple template literal
const message: TemplateString = `Hello, my name is ${name} and I am ${age} years old.`; // สร้างข้อความจาก template

// Multi-line template with HTML
const html: HTMLString = `
  <div class="user-card">     <!-- Container div -->
    <h2>${name}</h2>          <!-- User name heading -->
    <p>Age: ${age}</p>        <!-- User age paragraph -->
  </div>
`;

// Advanced: Template literal with function
const formatUserMessage = (user: UserInfo): TemplateString => {
  return `
    User Profile:
    Name: ${user.name}
    Age: ${user.age} years old
    Role: ${user.role.toUpperCase()}
  `; // Multi-line template with object properties
};

// Tagged template literals (Advanced)
type SQLQuery = string;

const sql = (strings: TemplateStringsArray, ...values: any[]): SQLQuery => {
  let result = ''; // ผลลัพธ์ final
  
  strings.forEach((string, i) => {
    result += string; // เพิ่ม string part
    if (values[i] !== undefined) {
      // Escape SQL injection (simplified)
      const escapedValue = typeof values[i] === 'string' 
        ? `'${values[i].replace(/'/g, "''")}'
        : values[i];
      result += escapedValue; // เพิ่ม escaped value
    }
  });
  
  return result;
};

// Usage of tagged template
const userId: number = 123;
const userName: string = "John's Data";
const query: SQLQuery = sql`
  SELECT * FROM users 
  WHERE id = ${userId} 
  AND name = ${userName}
`;

// React TSX component using template literals
interface CardProps {
  user: UserInfo;
  className?: string;
}

const UserCard: React.FC<CardProps> = ({ user, className = 'default-card' }) => {
  // CSS class generation using template literals
  const cardClass: string = `user-card ${className} ${user.role}-card`;
  
  return (
    <div className={cardClass}>
      <h2>{user.name}</h2>
      <p>Age: {user.age}</p>
      <span className={`badge ${user.role}`}>
        {user.role.toUpperCase()}
      </span>
    </div>
  );
};
```

#### แผนผังการทำงาน Template Literals
```
Template Literal Processing:
┌─────────────────────────────────────────────┐
│           Template Parts                    │
├─────────────────────────────────────────────┤
│ • Static strings: "Hello "                 │
│ • Expressions: ${variable}                 │
│ • Multi-line content                       │
└─────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────┐
│        Expression Evaluation               │
├─────────────────────────────────────────────┤
│ • Variable substitution                    │
│ • Function call results                    │
│ • Type conversion                          │
└─────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────┐
│         String Construction                 │
├─────────────────────────────────────────────┤
│ • Concatenate all parts                    │
│ • Preserve formatting                      │
│ • Apply escaping (if tagged)               │
└─────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────┐
│            Final Output                     │
├─────────────────────────────────────────────┤
│ • Complete string                          │
│ • Type-safe result                         │
│ • Ready for use                            │
└─────────────────────────────────────────────┘
```

### Async/Await และ Promises (TypeScript Implementation)
```typescript
// Type definitions สำหรับ API responses
interface User {
  id: number;
  name: string;
  email: string;
  avatar?: string;
}

interface Post {
  id: number;
  title: string;
  content: string;
  authorId: number;
}

interface Comment {
  id: number;
  content: string;
  postId: number;
  authorId: number;
}

interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

type ApiError = {
  code: string;
  message: string;
  details?: any;
};

// Promise-based approach with types
const fetchUserData = (userId: number): Promise<User> => {
  return fetch(`/api/users/${userId}`) // HTTP request
    .then((response: Response) => {
      if (!response.ok) { // ตรวจสอบ HTTP status
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      return response.json(); // แปลง response เป็น JSON
    })
    .then((data: User) => data) // คืนค่า user data
    .catch((error: Error) => {
      console.error('Error:', error); // Log error
      throw error; // Re-throw สำหรับ caller
    });
};

// Async/Await approach with comprehensive error handling
const fetchUserDataAsync = async (userId: number): Promise<User> => {
  try {
    const response: Response = await fetch(`/api/users/${userId}`); // รอ HTTP response
    
    if (!response.ok) { // ตรวจสอบความสำเร็จ
      throw new Error(`Failed to fetch user: ${response.status}`);
    }
    
    const data: User = await response.json(); // แปลง JSON
    return data; // คืนค่า typed user data
  } catch (error) {
    console.error('Error:', error);
    throw error; // Propagate error ต่อไป
  }
};

// Generic async function สำหรับ API calls
const apiCall = async <T>(
  url: string, 
  options?: RequestInit
): Promise<ApiResponse<T>> => {
  try {
    const response: Response = await fetch(url, options); // HTTP request
    
    if (!response.ok) {
      const errorData: ApiError = await response.json();
      throw new Error(errorData.message || 'API call failed');
    }
    
    const result: ApiResponse<T> = await response.json();
    return result; // คืนค่า typed response
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Multiple async operations with proper typing
interface CombinedData {
  users: User[];
  posts: Post[];
  comments: Comment[];
}

const fetchMultipleData = async (): Promise<CombinedData> => {
  try {
    // Parallel execution ด้วย Promise.all
    const [usersResponse, postsResponse, commentsResponse] = await Promise.all<
      Response,
      Response, 
      Response
    >([
      fetch('/api/users'),    // Fetch users
      fetch('/api/posts'),    // Fetch posts
      fetch('/api/comments')  // Fetch comments
    ]);
    
    // ตรวจสอบ response status ทุก request
    if (!usersResponse.ok || !postsResponse.ok || !commentsResponse.ok) {
      throw new Error('One or more requests failed');
    }
    
    // แปลง response เป็น JSON แบบ parallel
    const [users, posts, comments] = await Promise.all<
      User[],
      Post[],
      Comment[]
    >([
      usersResponse.json(),
      postsResponse.json(), 
      commentsResponse.json()
    ]);
    
    return { users, posts, comments }; // คืนค่า combined data
  } catch (error) {
    console.error('Error fetching data:', error);
    throw error; // Re-throw error
  }
};

// Advanced: Retry mechanism with exponential backoff
const fetchWithRetry = async <T>(
  fetchFn: () => Promise<T>, 
  maxRetries: number = 3,
  baseDelay: number = 1000
): Promise<T> => {
  let lastError: Error;
  
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fetchFn(); // พยายามเรียก function
    } catch (error) {
      lastError = error as Error;
      
      if (attempt === maxRetries) {
        throw lastError; // Throw หากครบจำนวน retry
      }
      
      // Exponential backoff delay
      const delay = baseDelay * Math.pow(2, attempt - 1);
      await new Promise(resolve => setTimeout(resolve, delay));
      
      console.log(`Retry attempt ${attempt} after ${delay}ms`);
    }
  }
  
  throw lastError!;
};

// Usage example with retry
const fetchUserWithRetry = async (userId: number): Promise<User> => {
  return fetchWithRetry(
    () => fetchUserDataAsync(userId), // Function to retry
    3, // Max attempts
    1000 // Base delay
  );
};

// React Hook สำหรับ async data fetching
interface UseAsyncState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

const useAsyncData = <T>(
  fetchFn: () => Promise<T>
): UseAsyncState<T> => {
  const [state, setState] = React.useState<UseAsyncState<T>>({
    data: null,
    loading: true,
    error: null
  });
  
  React.useEffect(() => {
    const loadData = async () => {
      try {
        setState(prev => ({ ...prev, loading: true, error: null }));
        const result = await fetchFn(); // เรียก async function
        setState({ data: result, loading: false, error: null });
      } catch (error) {
        setState({ 
          data: null, 
          loading: false, 
          error: (error as Error).message 
        });
      }
    };
    
    loadData();
  }, []);
  
  return state;
};
```

#### แผนผังการทำงาน Async/Await
```
Async/Await Execution Flow:
┌─────────────────────────────────────────────┐
│            Function Call                    │
├─────────────────────────────────────────────┤
│ async function fetchData(id)              │
└─────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────┐
│         Promise Creation                    │
├─────────────────────────────────────────────┤
│ • Initialize async operation               │
│ • Return Promise immediately               │
│ • Set up error handling                    │
└─────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────┐
│       Async Operation Execution            │
├─────────────────────────────────────────────┤
│ • await: Pause execution                   │
│ • Wait for Promise resolution              │
│ • Resume with result/error                 │
└─────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────┐
│            Error Handling                  │
├─────────────────────────────────────────────┤
│ Success: return data                      │
│ Error: try/catch block                    │
│ Finally: cleanup operations               │
└─────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────┐
│           Result Delivery                  │
├─────────────────────────────────────────────┤
│ • Resolve Promise with value               │
│ • Type-safe result                         │
│ • Caller receives data/error               │
└─────────────────────────────────────────────┘
```

## Development Tools และ Workflows

### Build Tools
- **Webpack**: Module bundler สำหรับ JavaScript applications
- **Vite**: Fast build tool สำหรับ modern web development
- **Create React App**: Tool สำหรับ bootstrap React applications
- **Babel**: JavaScript compiler สำหรับใช้ modern syntax
- **ESLint**: Tool สำหรับ lint JavaScript code
- **Prettier**: Code formatter

### Version Control
- **Git**: Distributed version control system
- **GitHub/GitLab**: Platform สำหรับ host Git repositories
- **Branch**: แขนงของ code development
- **Merge**: การรวม code จาก branches ต่างๆ
- **Pull Request**: การขอ review และ merge code
- **Commit**: การบันทึกการเปลี่ยนแปลงใน Git

### Testing
- **Unit Testing**: การทดสอบ individual units ของโค้ด
- **Integration Testing**: การทดสอบการทำงานร่วมกันของ components
- **End-to-End Testing**: การทดสอบ workflow ทั้งหมดของ application
- **Jest**: JavaScript testing framework
- **React Testing Library**: Testing utilities สำหรับ React components
- **Cypress**: End-to-end testing framework

### Performance Optimization
- **Code Splitting**: การแบ่งโค้ดเป็นชิ้นเล็กๆ สำหรับ lazy loading
- **Tree Shaking**: การลบ dead code ออกจาก bundle
- **Minification**: การลดขนาดของ code
- **Compression**: การบีบอัดไฟล์เพื่อลดขนาด
- **Caching**: การเก็บข้อมูลไว้ในหน่วยความจำเพื่อเพิ่มความเร็ว
- **CDN (Content Delivery Network)**: เครือข่ายสำหรับส่งไฟล์อย่างรวดเร็ว

## ตัวอย่าง Modern TypeScript Patterns

```typescript
// Type definitions สำหรับ design patterns
interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  createdAt: Date;
  isActive: boolean;
}

type UserRole = 'admin' | 'user' | 'guest' | 'moderator';

interface UserActions {
  activate(): void;
  deactivate(): void;
  updateEmail(newEmail: string): void;
}

type EventCallback<T = any> = (data: T) => void;
type EventMap = Record<string, EventCallback[]>;

// Module Pattern with TypeScript
interface UserModuleInterface {
  addUser: (user: Omit<User, 'id' | 'createdAt'>) => void; // ลบ id และ createdAt ออก
  getUsers: () => User[];                                    // คืนค่า copy ของ users array
  findUser: (id: number) => User | undefined;                // หา user ตาม id
  getUsersByRole: (role: UserRole) => User[];                // Filter by role
  updateUser: (id: number, updates: Partial<User>) => boolean; // Update user
  removeUser: (id: number) => boolean;                       // Remove user
}

const UserModule: UserModuleInterface = (() => {
  let users: User[] = []; // Private array เก็บ users
  let nextId: number = 1; // Auto-increment ID
  
  const addUser = (userData: Omit<User, 'id' | 'createdAt'>): void => {
    const newUser: User = {
      id: nextId++,           // Auto-generated ID
      ...userData,            // Spread user data
      createdAt: new Date(),  // วันที่สร้าง
      isActive: true          // Default active status
    };
    users.push(newUser); // เพิ่มลง array
  };
  
  const getUsers = (): User[] => {
    return [...users]; // Return shallow copy เพื่อ immutability
  };
  
  const findUser = (id: number): User | undefined => {
    return users.find((user: User) => user.id === id); // หา user ตาม ID
  };
  
  const getUsersByRole = (role: UserRole): User[] => {
    return users.filter((user: User) => user.role === role); // Filter by role
  };
  
  const updateUser = (id: number, updates: Partial<User>): boolean => {
    const userIndex = users.findIndex(user => user.id === id);
    if (userIndex === -1) return false; // User not found
    
    users[userIndex] = { ...users[userIndex], ...updates }; // Merge updates
    return true;
  };
  
  const removeUser = (id: number): boolean => {
    const userIndex = users.findIndex(user => user.id === id);
    if (userIndex === -1) return false;
    
    users.splice(userIndex, 1); // ลบ user ออกจาก array
    return true;
  };
  
  // Public API with type safety
  return {
    addUser,
    getUsers,
    findUser,
    getUsersByRole,
    updateUser,
    removeUser
  };
})();

// Factory Pattern with proper TypeScript types
type CreateUserOptions = {
  name: string;
  email: string;
  role?: UserRole;
};

type UserWithMethods = User & UserActions;

const createUser = ({ name, email, role = 'user' }: CreateUserOptions): UserWithMethods => {
  const userData: User = {
    id: Date.now(),         // Unique timestamp ID
    name,                   // User name
    email,                  // User email
    role,                   // User role (default: 'user')
    createdAt: new Date(),  // Creation timestamp
    isActive: true          // Default active status
  };
  
  // Methods with proper typing
  const activate = (): void => {
    userData.isActive = true; // Set active status
  };
  
  const deactivate = (): void => {
    userData.isActive = false; // Set inactive status
  };
  
  const updateEmail = (newEmail: string): void => {
    // Email validation (simplified)
    if (newEmail.includes('@')) {
      userData.email = newEmail; // Update email if valid
    } else {
      throw new Error('Invalid email format');
    }
  };
  
  // Return object with data and methods
  return {
    ...userData,
    activate,
    deactivate,
    updateEmail
  };
};

// Observer Pattern with Generic Types
interface EventEmitterInterface<T extends Record<string, any> = Record<string, any>> {
  on<K extends keyof T>(eventName: K, callback: EventCallback<T[K]>): void;
  emit<K extends keyof T>(eventName: K, data: T[K]): void;
  off<K extends keyof T>(eventName: K, callback: EventCallback<T[K]>): void;
  removeAllListeners(eventName?: keyof T): void;
}

// Event type definitions
interface AppEvents {
  'user:created': User;
  'user:updated': { id: number; changes: Partial<User> };
  'user:deleted': { id: number };
  'system:error': { message: string; code: string };
}

class EventEmitter<T extends Record<string, any> = Record<string, any>> 
  implements EventEmitterInterface<T> {
  
  private events: Map<keyof T, EventCallback[]> = new Map(); // Private events storage
  
  constructor() {
    this.events = new Map(); // Initialize events map
  }
  
  on<K extends keyof T>(eventName: K, callback: EventCallback<T[K]>): void {
    if (!this.events.has(eventName)) {
      this.events.set(eventName, []); // Create event array if not exists
    }
    this.events.get(eventName)!.push(callback); // Add callback to event
  }
  
  emit<K extends keyof T>(eventName: K, data: T[K]): void {
    const callbacks = this.events.get(eventName);
    if (callbacks) {
      callbacks.forEach((callback: EventCallback<T[K]>) => {
        try {
          callback(data); // Execute callback with data
        } catch (error) {
          console.error(`Error in event listener for ${String(eventName)}:`, error);
        }
      });
    }
  }
  
  off<K extends keyof T>(eventName: K, callback: EventCallback<T[K]>): void {
    const callbacks = this.events.get(eventName);
    if (callbacks) {
      const filtered = callbacks.filter(cb => cb !== callback); // Remove specific callback
      this.events.set(eventName, filtered);
    }
  }
  
  removeAllListeners(eventName?: keyof T): void {
    if (eventName) {
      this.events.delete(eventName); // Remove all listeners for specific event
    } else {
      this.events.clear(); // Clear all events
    }
  }
}

// Usage example with type safety
const appEventEmitter = new EventEmitter<AppEvents>();

// Type-safe event listeners
appEventEmitter.on('user:created', (user: User) => {
  console.log(`New user created: ${user.name}`);
});

appEventEmitter.on('user:updated', ({ id, changes }) => {
  console.log(`User ${id} updated:`, changes);
});

// Singleton Pattern with TypeScript
class DatabaseConnection {
  private static instance: DatabaseConnection;
  private connected: boolean = false;
  private connectionString: string;
  
  private constructor(connectionString: string) {
    this.connectionString = connectionString; // Private constructor
  }
  
  public static getInstance(connectionString: string): DatabaseConnection {
    if (!DatabaseConnection.instance) {
      DatabaseConnection.instance = new DatabaseConnection(connectionString);
    }
    return DatabaseConnection.instance; // Return singleton instance
  }
  
  public connect(): void {
    if (!this.connected) {
      console.log(`Connecting to: ${this.connectionString}`);
      this.connected = true;
    }
  }
  
  public disconnect(): void {
    this.connected = false;
  }
  
  public isConnected(): boolean {
    return this.connected;
  }
}
```

#### แผนผัง Design Patterns Architecture
```
TypeScript Design Patterns Structure:

┌───────────────────────────────────────────────────────────────────┐
│                    Creational Patterns                           │
├───────────────────────────────────────────────────────────────────┤
│ • Factory Pattern: createUser() function                         │
│ • Singleton Pattern: DatabaseConnection class                     │
│ • Module Pattern: UserModule IIFE                                 │
└───────────────────────────────────────────────────────────────────┘

┌───────────────────────────────────────────────────────────────────┐
│                   Behavioral Patterns                          │
├───────────────────────────────────────────────────────────────────┤
│ • Observer Pattern: EventEmitter<T> class                        │
│ • Strategy Pattern: Different user roles                          │
│ • Command Pattern: User actions (activate, deactivate)           │
└───────────────────────────────────────────────────────────────────┘

┌───────────────────────────────────────────────────────────────────┐
│                    Type Safety Benefits                         │
├───────────────────────────────────────────────────────────────────┤
│ • Compile-time error detection                                   │
│ • IntelliSense and auto-completion                              │
│ • Refactoring safety                                            │
│ • Clear contracts and interfaces                                │
└───────────────────────────────────────────────────────────────────┘
```

## API Design Patterns (TypeScript Implementation)

### REST API Best Practices with TypeScript
```typescript
// API Response Types
interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
  timestamp: string;
}

interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  status: number;
}

interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
}

interface Post {
  id: number;
  title: string;
  content: string;
  authorId: number;
  createdAt: string;
  updatedAt: string;
}

// Query Parameters Types
interface UserQueryParams {
  page?: number;
  limit?: number;
  sort?: 'name' | 'email' | 'createdAt';
  order?: 'asc' | 'desc';
  filter?: 'active' | 'inactive' | 'all';
  search?: string;
}

interface CreateUserRequest {
  name: string;
  email: string;
  role?: 'user' | 'admin';
}

type UpdateUserRequest = Partial<Omit<User, 'id' | 'createdAt' | 'updatedAt'>>;

/* 
โครงสร้าง API URLs ตาม REST principles:

GET    /api/users          // ดึงข้อมูล users ทั้งหมด
GET    /api/users/:id      // ดึง user ตาม ID ที่ระบุ
POST   /api/users          // สร้าง user ใหม่
PUT    /api/users/:id      // อัพเดท user ทั้งหมด
PATCH  /api/users/:id      // อัพเดท user บางส่วน
DELETE /api/users/:id      // ลบ user

// Nested resources - ทรัพยากรที่เกี่ยวข้อง
GET    /api/users/:id/posts     // ดึง posts ของ user
POST   /api/users/:id/posts     // สร้าง post ให้ user
DELETE /api/posts/:id           // ลบ post ตาม ID

// Query parameters - การกรอง, เรียง, แบ่งหน้า
GET /api/users?page=1&limit=10&sort=name&order=asc&filter=active
*/

// API Client Class with TypeScript
class ApiClient {
  private baseUrl: string;
  private defaultHeaders: Record<string, string>;
  
  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;                    // Base API URL
    this.defaultHeaders = {                    // Default headers
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    };
  }
  
  // Generic GET method
  async get<T>(
    endpoint: string, 
    params?: Record<string, any>
  ): Promise<ApiResponse<T>> {
    const url = new URL(`${this.baseUrl}${endpoint}`);
    
    // Add query parameters
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, value.toString());
        }
      });
    }
    
    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: this.defaultHeaders
    });
    
    return this.handleResponse<T>(response); // Process response
  }
  
  // Generic POST method
  async post<T, U = any>(
    endpoint: string, 
    data: U
  ): Promise<ApiResponse<T>> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'POST',
      headers: this.defaultHeaders,
      body: JSON.stringify(data) // Convert data to JSON
    });
    
    return this.handleResponse<T>(response);
  }
  
  // Generic PUT method
  async put<T, U = any>(
    endpoint: string, 
    data: U
  ): Promise<ApiResponse<T>> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'PUT',
      headers: this.defaultHeaders,
      body: JSON.stringify(data)
    });
    
    return this.handleResponse<T>(response);
  }
  
  // Generic PATCH method  
  async patch<T, U = any>(
    endpoint: string, 
    data: U
  ): Promise<ApiResponse<T>> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'PATCH',
      headers: this.defaultHeaders,
      body: JSON.stringify(data)
    });
    
    return this.handleResponse<T>(response);
  }
  
  // Generic DELETE method
  async delete<T>(
    endpoint: string
  ): Promise<ApiResponse<T>> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'DELETE',
      headers: this.defaultHeaders
    });
    
    return this.handleResponse<T>(response);
  }
  
  // Handle API responses with proper error handling
  private async handleResponse<T>(response: Response): Promise<ApiResponse<T>> {
    const responseData = await response.json();
    
    if (!response.ok) {
      throw new ApiError(
        responseData.error?.message || 'API request failed',
        response.status,
        responseData.error?.code
      );
    }
    
    return responseData as ApiResponse<T>;
  }
}

// User Service with typed methods
class UserService {
  private apiClient: ApiClient;
  
  constructor(apiClient: ApiClient) {
    this.apiClient = apiClient; // Dependency injection
  }
  
  // Get all users with pagination
  async getUsers(params?: UserQueryParams): Promise<PaginatedResponse<User>> {
    return this.apiClient.get<User[]>('/users', params);
  }
  
  // Get user by ID
  async getUser(id: number): Promise<ApiResponse<User>> {
    return this.apiClient.get<User>(`/users/${id}`);
  }
  
  // Create new user
  async createUser(userData: CreateUserRequest): Promise<ApiResponse<User>> {
    return this.apiClient.post<User, CreateUserRequest>('/users', userData);
  }
  
  // Update user
  async updateUser(
    id: number, 
    updates: UpdateUserRequest
  ): Promise<ApiResponse<User>> {
    return this.apiClient.patch<User, UpdateUserRequest>(`/users/${id}`, updates);
  }
  
  // Delete user
  async deleteUser(id: number): Promise<ApiResponse<null>> {
    return this.apiClient.delete<null>(`/users/${id}`);
  }
  
  // Get user's posts
  async getUserPosts(userId: number): Promise<ApiResponse<Post[]>> {
    return this.apiClient.get<Post[]>(`/users/${userId}/posts`);
  }
}
```

### Error Handling Patterns (TypeScript)
```typescript
// Error Types and Interfaces
interface ApiErrorResponse {
  error: {
    code: string;
    message: string;
    details?: Record<string, any>;
    timestamp: string;
    path: string;
  };
  status: number;
}

interface ValidationError {
  field: string;
  message: string;
  value?: any;
}

interface ErrorContext {
  userId?: number;
  requestId?: string;
  userAgent?: string;
  ip?: string;
}

// Custom Error Classes
class ApiError extends Error {
  public readonly statusCode: number;
  public readonly errorCode: string;
  public readonly details?: Record<string, any>;
  
  constructor(
    message: string, 
    statusCode: number = 500, 
    errorCode: string = 'INTERNAL_ERROR',
    details?: Record<string, any>
  ) {
    super(message);
    this.name = 'ApiError';            // Error type name
    this.statusCode = statusCode;       // HTTP status code
    this.errorCode = errorCode;         // Custom error code
    this.details = details;             // Additional error details
    
    // Maintain proper stack trace
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, ApiError);
    }
  }
}

class ValidationError extends Error {
  public readonly field: string;
  public readonly value: any;
  
  constructor(field: string, message: string, value?: any) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;                 // Invalid field name
    this.value = value;                 // Invalid value
  }
}

class NetworkError extends Error {
  public readonly originalError: Error;
  
  constructor(message: string, originalError: Error) {
    super(message);
    this.name = 'NetworkError';
    this.originalError = originalError;  // Original network error
  }
}

// Standardized Error Response Builder
class ErrorResponseBuilder {
  static createErrorResponse(
    error: Error, 
    context?: ErrorContext
  ): ApiErrorResponse {
    let statusCode = 500;
    let errorCode = 'INTERNAL_ERROR';
    
    // Determine error type and set appropriate codes
    if (error instanceof ApiError) {
      statusCode = error.statusCode;
      errorCode = error.errorCode;
    } else if (error instanceof ValidationError) {
      statusCode = 400;
      errorCode = 'VALIDATION_ERROR';
    } else if (error instanceof NetworkError) {
      statusCode = 503;
      errorCode = 'NETWORK_ERROR';
    }
    
    return {
      error: {
        code: errorCode,                           // Error code
        message: error.message,                    // Error message
        details: (error as any).details || {},     // Additional details
        timestamp: new Date().toISOString(),       // Error timestamp
        path: context?.requestId || 'unknown'      // Request path/ID
      },
      status: statusCode                           // HTTP status
    };
  }
}

// Enhanced API Client with comprehensive error handling
class SafeApiClient {
  private baseUrl: string;
  private retryAttempts: number;
  private retryDelay: number;
  
  constructor(baseUrl: string, retryAttempts: number = 3, retryDelay: number = 1000) {
    this.baseUrl = baseUrl;
    this.retryAttempts = retryAttempts;   // Max retry attempts
    this.retryDelay = retryDelay;         // Delay between retries
  }
  
  // Safe API call with retry mechanism
  async safeApiCall<T>(
    url: string, 
    options: RequestInit = {}
  ): Promise<T> {
    let lastError: Error;
    
    for (let attempt = 1; attempt <= this.retryAttempts; attempt++) {
      try {
        const response = await fetch(`${this.baseUrl}${url}`, {
          ...options,
          headers: {
            'Content-Type': 'application/json',
            ...options.headers
          }
        });
        
        // Handle HTTP errors
        if (!response.ok) {
          const errorData: ApiErrorResponse = await response.json();
          throw new ApiError(
            errorData.error.message,
            response.status,
            errorData.error.code,
            errorData.error.details
          );
        }
        
        const result: T = await response.json();
        return result; // Return successful result
        
      } catch (error) {
        lastError = error as Error;
        
        // Don't retry for certain errors
        if (error instanceof ApiError && error.statusCode < 500) {
          throw error; // Client errors shouldn't be retried
        }
        
        // If this is the last attempt, throw the error
        if (attempt === this.retryAttempts) {
          throw lastError;
        }
        
        // Wait before retry with exponential backoff
        await this.delay(this.retryDelay * Math.pow(2, attempt - 1));
        console.log(`Retry attempt ${attempt} failed, retrying...`);
      }
    }
    
    throw lastError!;
  }
  
  // Delay utility for retry mechanism
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// Global Error Handler for React Applications
class GlobalErrorHandler {
  private static instance: GlobalErrorHandler;
  private errorCallbacks: Array<(error: Error, context?: any) => void> = [];
  
  public static getInstance(): GlobalErrorHandler {
    if (!GlobalErrorHandler.instance) {
      GlobalErrorHandler.instance = new GlobalErrorHandler();
    }
    return GlobalErrorHandler.instance;
  }
  
  // Register error callback
  public onError(callback: (error: Error, context?: any) => void): void {
    this.errorCallbacks.push(callback);
  }
  
  // Handle error and notify all callbacks
  public handleError(error: Error, context?: any): void {
    console.error('Global Error:', error, context);
    
    this.errorCallbacks.forEach(callback => {
      try {
        callback(error, context); // Execute callback
      } catch (callbackError) {
        console.error('Error in error callback:', callbackError);
      }
    });
  }
}

// Usage Example
const apiClient = new SafeApiClient('https://api.example.com');
const userService = new UserService(apiClient as any);
const errorHandler = GlobalErrorHandler.getInstance();

// Register global error handler
errorHandler.onError((error, context) => {
  // Log to monitoring service
  console.error('Application Error:', {
    error: error.message,
    stack: error.stack,
    context
  });
});
```

#### แผนผัง API Error Handling Flow
```
API Error Handling Architecture:

┌───────────────────────────────────────────────────────────────────┐
│                        API Request                               │
├───────────────────────────────────────────────────────────────────┤
│ fetch() → Network Layer → Server Response               │
└───────────────────────────────────────────────────────────────────┘
           ↓
┌───────────────────────────────────────────────────────────────────┐
│                   Error Detection                              │
├───────────────────────────────────────────────────────────────────┤
│ • Network Errors (timeout, connection failed)               │
│ • HTTP Errors (4xx, 5xx status codes)                        │
│ • Validation Errors (invalid data format)                    │
└───────────────────────────────────────────────────────────────────┘
           ↓
┌───────────────────────────────────────────────────────────────────┐
│                 Error Classification                          │
├───────────────────────────────────────────────────────────────────┤
│ Retryable (5xx) │ Non-retryable (4xx) │ Fatal (Network)     │
└───────────────────────────────────────────────────────────────────┘
           ↓
┌───────────────────────────────────────────────────────────────────┐
│                   Recovery Strategy                           │
├───────────────────────────────────────────────────────────────────┤
│ • Retry with exponential backoff                             │
│ • Fallback to cached data                                     │
│ • Show user-friendly error message                           │
│ • Log error for debugging                                     │
└───────────────────────────────────────────────────────────────────┘
```

---

## สรุปสำหรับสอบ Final: TypeScript Advanced Concepts

### หัวข้อสำคัญที่ต้องจำ

#### 1. TypeScript Fundamentals ⭐⭐⭐
```typescript
// Type Annotations - การระบุชนิด type
const name: string = "John";           // Primitive type
const age: number = 30;               // Number type
const isActive: boolean = true;       // Boolean type

// Interface Definition - นิยาม structure ของ object
interface User {
  id: number;
  name: string;
  email: string;
  role?: 'admin' | 'user';            // Optional property with union type
}

// Generic Types - สำหรับการใช้งานซ้ำ
 function getData<T>(items: T[]): T[] {
  return [...items];
}
```

#### 2. Advanced Type Features ⭐⭐⭐
```typescript
// Union Types - รวมหลาย type
type Status = 'loading' | 'success' | 'error';

// Conditional Types - type ตามเงื่อนไข
type ApiResponse<T> = T extends string ? string : number;

// Utility Types - type helpers
type PartialUser = Partial<User>;      // ทำให้ทุก property เป็น optional
type RequiredUser = Required<User>;    // ทำให้ทุก property เป็น required
type UserEmail = Pick<User, 'email'>;  // เลือกเฉพาะ property ที่ต้องการ
```

#### 3. Async Programming Patterns ⭐⭐⭐⭐
```typescript
// Promise with proper typing
const fetchUser = async (id: number): Promise<User> => {
  const response = await fetch(`/api/users/${id}`);
  if (!response.ok) throw new Error('User not found');
  return response.json();
};

// Error handling with custom types
class ApiError extends Error {
  constructor(public statusCode: number, message: string) {
    super(message);
  }
}
```

#### 4. Design Patterns Implementation ⭐⭐⭐⭐
```typescript
// Singleton Pattern
class DatabaseConnection {
  private static instance: DatabaseConnection;
  
  public static getInstance(): DatabaseConnection {
    if (!DatabaseConnection.instance) {
      DatabaseConnection.instance = new DatabaseConnection();
    }
    return DatabaseConnection.instance;
  }
}

// Observer Pattern with generics
class EventEmitter<T extends Record<string, any>> {
  private events = new Map<keyof T, Function[]>();
  
  on<K extends keyof T>(event: K, callback: (data: T[K]) => void) {
    // Implementation here
  }
}
```

### ข้อผิดพลาดที่พบบ่อย ❌

#### 1. Type Safety Issues
```typescript
// ❌ ผิด: ใช้ any type
let user: any = { name: "John" };
user.invalidMethod(); // No error at compile time

// ✅ ถูก: ใช้ proper typing
interface User { name: string; }
let user: User = { name: "John" };
// user.invalidMethod(); // Compile error

// ❌ ผิด: Missing error handling
const fetchData = async () => {
  const response = await fetch('/api/data');
  return response.json(); // What if response is not ok?
};

// ✅ ถูก: Proper error handling
const fetchData = async (): Promise<Data> => {
  try {
    const response = await fetch('/api/data');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Fetch error:', error);
    throw error;
  }
};
```

#### 2. Memory Leaks
```typescript
// ❌ ผิด: ไม่ cleanup event listeners
class Component {
  constructor() {
    window.addEventListener('resize', this.handleResize);
  }
  // Missing cleanup in destructor
}

// ✅ ถูก: Proper cleanup
class Component {
  constructor() {
    window.addEventListener('resize', this.handleResize);
  }
  
  destroy() {
    window.removeEventListener('resize', this.handleResize);
  }
}
```

### TypeScript Best Practices ✅

#### 1. Interface vs Type
```typescript
// ใช้ Interface สำหรับ object structure
interface User {
  id: number;
  name: string;
}

// ใช้ Type สำหรับ union, computed types
type Status = 'loading' | 'success' | 'error';
type UserKeys = keyof User;
```

#### 2. Generic Constraints
```typescript
// กำหนดขอบเขตของ generic types
function updateEntity<T extends { id: number }>(
  entity: T, 
  updates: Partial<T>
): T {
  return { ...entity, ...updates };
}
```

#### 3. Proper Error Handling
```typescript
// สร้าง custom error classes
class ValidationError extends Error {
  constructor(public field: string, message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

// ใช้ Result pattern
type Result<T, E = Error> = 
  | { success: true; data: T }
  | { success: false; error: E };
```

### คำถามที่อาจออกในสอบ 📝

1. **Arrow Functions vs Regular Functions** - ความแตกต่างและการใช้งาน
2. **Destructuring Assignment** - การแยก properties จาก objects/arrays
3. **Spread Operator** - การคัดลอกและรวม arrays/objects
4. **Template Literals** - การสร้าง strings แบบ dynamic
5. **Async/Await vs Promises** - การจัดการ asynchronous operations
6. **Design Patterns** - Module, Factory, Observer, Singleton patterns
7. **API Error Handling** - การจัดการ errors และ retry mechanisms
8. **TypeScript Type System** - Interfaces, Generics, Utility Types

### เทคนิคการอ่านโค้ด 📚

1. **อ่านโค้ดอย่างรอบคอบ** - เข้าใจการทำงานของ function ก่อนเขียน
2. **ดู type definitions** - เข้าใจว่า parameter และ return type คืออะไร
3. **เข้าใจ error handling patterns** - try/catch, custom errors, retry logic
4. **เข้าใจความแตกต่าง** - Promise vs Async/Await
5. **รู้จัก design patterns** - เมื่อไหนใช้ pattern ไหน

### ตัวอย่างโค้ดสำคัญ 💻

```typescript
// สร้าง User service ด้วย TypeScript
interface User {
  id: number;
  name: string;
  email: string;
}

class UserService {
  private users: User[] = [];
  
  // เพิ่ม user ใหม่
  async createUser(userData: Omit<User, 'id'>): Promise<User> {
    const newUser: User = {
      id: Date.now(),
      ...userData
    };
    this.users.push(newUser);
    return newUser;
  }
  
  // หา user ตาม ID
  findUser(id: number): User | undefined {
    return this.users.find(user => user.id === id);
  }
  
  // อัพเดท user
  updateUser(id: number, updates: Partial<User>): User | null {
    const userIndex = this.users.findIndex(user => user.id === id);
    if (userIndex === -1) return null;
    
    this.users[userIndex] = { ...this.users[userIndex], ...updates };
    return this.users[userIndex];
  }
}
```

**โชคดีในการสอบ! 🎆**

---

## รายการอ้างอิงสำคัญ 📚

### เอกสารและบทความต่างๆ

1. **MDN Web Docs** - https://developer.mozilla.org/
   - JavaScript ES6+ Features
   - Web APIs and Browser features

2. **TypeScript Official Documentation** - https://www.typescriptlang.org/docs/
   - Type System deep dive
   - Advanced TypeScript patterns

3. **React Documentation** - https://react.dev/
   - Modern React patterns
   - Hooks and component design

4. **Redux Toolkit Documentation** - https://redux-toolkit.js.org/
   - State management patterns
   - RTK Query for API calls

### หนังสือแนะนำ

- **"You Don't Know JS"** by Kyle Simpson
- **"Effective TypeScript"** by Dan Vanderkam  
- **"Clean Code"** by Robert C. Martin
- **"JavaScript: The Good Parts"** by Douglas Crockford

### Online Courses

- **freeCodeCamp** - JavaScript Algorithms and Data Structures
- **Coursera** - Web Development Specializations
- **Udemy** - TypeScript and React courses
- **Pluralsight** - Advanced JavaScript patterns

### Practice Platforms

- **LeetCode** - Algorithm problems
- **Codewars** - JavaScript challenges
- **HackerRank** - Programming exercises
- **TypeScript Playground** - https://www.typescriptlang.org/play

---

*ไฟล์นี้รวบรวมความรู้สำคัญด้าน TypeScript และ Modern JavaScript สำหรับการสอบ Final ของคุณ - สร้างไว้สำหรับการเรียนรู้และทำความเข้าใจเทคโนโลยี Web Development สมัยใหม่*