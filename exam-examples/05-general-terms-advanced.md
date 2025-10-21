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

### Arrow Functions
```javascript
// Traditional function
function add(a, b) {
  return a + b;
}

// Arrow function
const add = (a, b) => a + b;

// Arrow function with block
const processData = (data) => {
  const processed = data.map(item => item * 2);
  return processed.filter(item => item > 10);
};
```

### Destructuring
```javascript
// Object destructuring
const user = { name: 'John', age: 30, email: 'john@example.com' };
const { name, age, email } = user;

// Array destructuring
const colors = ['red', 'green', 'blue'];
const [primary, secondary, tertiary] = colors;

// Function parameter destructuring
const greetUser = ({ name, age }) => {
  console.log(`Hello ${name}, you are ${age} years old`);
};
```

### Spread Operator
```javascript
// Array spread
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2];

// Object spread
const original = { name: 'John', age: 30 };
const updated = { ...original, age: 31, city: 'New York' };

// Function arguments
const numbers = [1, 2, 3, 4, 5];
const max = Math.max(...numbers);
```

### Template Literals
```javascript
const name = 'John';
const age = 30;

// Template literal
const message = `Hello, my name is ${name} and I am ${age} years old.`;

// Multi-line strings
const html = `
  <div class="user-card">
    <h2>${name}</h2>
    <p>Age: ${age}</p>
  </div>
`;
```

### Async/Await และ Promises
```javascript
// Promise
const fetchUserData = (userId) => {
  return fetch(`/api/users/${userId}`)
    .then(response => response.json())
    .then(data => data)
    .catch(error => console.error('Error:', error));
};

// Async/Await
const fetchUserDataAsync = async (userId) => {
  try {
    const response = await fetch(`/api/users/${userId}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
};

// Multiple async operations
const fetchMultipleData = async () => {
  try {
    const [users, posts, comments] = await Promise.all([
      fetch('/api/users'),
      fetch('/api/posts'),
      fetch('/api/comments')
    ]);
    
    return {
      users: await users.json(),
      posts: await posts.json(),
      comments: await comments.json()
    };
  } catch (error) {
    console.error('Error fetching data:', error);
  }
};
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

## ตัวอย่าง Modern JavaScript Patterns

```javascript
// Module Pattern
const UserModule = (() => {
  let users = [];
  
  const addUser = (user) => {
    users.push(user);
  };
  
  const getUsers = () => {
    return [...users]; // Return copy
  };
  
  const findUser = (id) => {
    return users.find(user => user.id === id);
  };
  
  // Public API
  return {
    addUser,
    getUsers,
    findUser
  };
})();

// Factory Pattern
const createUser = (name, email, role = 'user') => ({
  id: Date.now(),
  name,
  email,
  role,
  createdAt: new Date(),
  isActive: true,
  
  // Methods
  activate() {
    this.isActive = true;
  },
  
  deactivate() {
    this.isActive = false;
  },
  
  updateEmail(newEmail) {
    this.email = newEmail;
  }
});

// Observer Pattern (Simple Event Emitter)
class EventEmitter {
  constructor() {
    this.events = {};
  }
  
  on(eventName, callback) {
    if (!this.events[eventName]) {
      this.events[eventName] = [];
    }
    this.events[eventName].push(callback);
  }
  
  emit(eventName, data) {
    if (this.events[eventName]) {
      this.events[eventName].forEach(callback => callback(data));
    }
  }
  
  off(eventName, callback) {
    if (this.events[eventName]) {
      this.events[eventName] = this.events[eventName]
        .filter(cb => cb !== callback);
    }
  }
}
```

## API Design Patterns

### REST API Best Practices
```javascript
// Good URL structure
GET    /api/users          // Get all users
GET    /api/users/:id      // Get specific user
POST   /api/users          // Create new user
PUT    /api/users/:id      // Update user (full update)
PATCH  /api/users/:id      // Update user (partial update)
DELETE /api/users/:id      // Delete user

// Nested resources
GET    /api/users/:id/posts     // Get user's posts
POST   /api/users/:id/posts     // Create post for user
DELETE /api/posts/:id           // Delete specific post

// Query parameters for filtering, sorting, pagination
GET /api/users?page=1&limit=10&sort=name&filter=active
```

### Error Handling Patterns
```javascript
// Standardized error response
const errorResponse = {
  error: {
    code: 'USER_NOT_FOUND',
    message: 'User with ID 123 not found',
    details: {
      userId: 123,
      timestamp: new Date().toISOString()
    }
  }
};

// Client-side error handling
const apiCall = async (url, options = {}) => {
  try {
    const response = await fetch(url, options);
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error.message || 'Something went wrong');
    }
    
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};
```