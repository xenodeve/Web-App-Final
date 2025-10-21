# React Redux Toolkit TypeScript/TSX Examples with Comments

## 📁 โครงสร้าง Redux Toolkit Architecture

```
redux-toolkit-typescript-app/
├── src/
│   ├── store/                           # 🏪 Redux Store Configuration
│   │   ├── index.ts                     # 🔧 Store setup & configuration
│   │   ├── hooks.ts                     # 🎣 Typed Redux hooks
│   │   └── slices/                      # 📦 Feature-based state slices
│   │       ├── counterSlice.ts          # 🔢 Counter state management
│   │       ├── todoSlice.ts             # ✅ Todo CRUD operations
│   │       └── userSlice.ts             # 👤 Authentication & user data
│   ├── types/                           # 📋 TypeScript Type Definitions
│   │   ├── counter.types.ts             # 🔢 Counter-related types
│   │   ├── todo.types.ts                # ✅ Todo-related types
│   │   ├── user.types.ts                # 👤 User-related types
│   │   └── api.types.ts                 # 🌐 API response types
│   ├── components/                      # 🧩 React Components
│   │   ├── Counter.tsx                  # 🔢 Counter component
│   │   ├── TodoList.tsx                 # ✅ Todo list management
│   │   ├── UserProfile.tsx              # 👤 User profile display
│   │   └── common/                      # 🔄 Reusable components
│   │       ├── LoadingSpinner.tsx       # ⏳ Loading indicator
│   │       └── ErrorBoundary.tsx        # 🚨 Error handling
│   ├── services/                        # 🌐 API Service Layer
│   │   ├── api.ts                       # 📡 Base API configuration
│   │   ├── todoApi.ts                   # ✅ Todo API endpoints
│   │   └── authApi.ts                   # 🔐 Authentication API
│   └── utils/                           # 🛠️ Helper Functions
│       ├── storage.ts                   # 💾 localStorage helpers
│       └── validation.ts                # ✅ Input validation
```

## 🗺️ Redux Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        📱 React Component Layer                         │
│                    (UI Components with useSelector)                    │
└─────────────────────┬───────────────────────────────────────────────────┘
                      │
                      ▼ dispatch(action)
┌─────────────────────────────────────────────────────────────────────────┐
│                        🎯 Actions & Thunks                             │
│   ┌─────────────────┐   ┌─────────────────┐   ┌─────────────────┐     │
│   │ Sync Actions    │   │ Async Thunks    │   │ Extra Reducers  │     │
│   │ (immediate)     │   │ (API calls)     │   │ (async handlers)│     │
│   └─────────────────┘   └─────────────────┘   └─────────────────┘     │
└─────────────────────┬───────────────────────────────────────────────────┘
                      │
                      ▼ payload
┌─────────────────────────────────────────────────────────────────────────┐
│                    🔄 Redux Toolkit Slices                             │
│   ┌─────────────────┐   ┌─────────────────┐   ┌─────────────────┐     │
│   │ Reducers        │   │ Immer Updates   │   │ State Mutations │     │
│   │ (pure functions)│   │ (immutable)     │   │ (safe changes)  │     │
│   └─────────────────┘   └─────────────────┘   └─────────────────┘     │
└─────────────────────┬───────────────────────────────────────────────────┘
                      │
                      ▼ updated state
┌─────────────────────────────────────────────────────────────────────────┐
│                      🏪 Redux Store (State Tree)                       │
│   ┌─────────────────┐   ┌─────────────────┐   ┌─────────────────┐     │
│   │ counter: {...}  │   │ todos: {...}    │   │ user: {...}     │     │
│   │ - value         │   │ - items[]       │   │ - currentUser   │     │
│   │ - step          │   │ - loading       │   │ - isAuth        │     │
│   │ - history[]     │   │ - filter        │   │ - preferences   │     │
│   └─────────────────┘   └─────────────────┘   └─────────────────┘     │
└─────────────────────┬───────────────────────────────────────────────────┘
                      │
                      ▼ useSelector(state => state.feature.data)
┌─────────────────────────────────────────────────────────────────────────┐
│                     🎨 UI Re-render & Update                           │
│              (Components automatically update when state changes)      │
└─────────────────────────────────────────────────────────────────────────┘
```

## ⚡ Redux Toolkit Slice Creation Flow

```
📝 Slice Definition Process:

1️⃣  [createSlice()] ──┐
                      │
2️⃣  [Initial State] ◄─┘ ← Define default values
                      │
3️⃣  [Reducers] ◄──────┘ ← Pure functions for state updates
                      │
4️⃣  [Actions] ◄───────┘ ← Auto-generated action creators
                      │
5️⃣  [Selectors] ◄─────┘ ← Functions to read state data
                      │
6️⃣  [Export] ◄────────┘ ← Actions, selectors, reducer
                      │
7️⃣  [Store Config] ◄──┘ ← Add reducer to store
                      │
8️⃣  [Component Use] ◄─┘ ← useSelector & useDispatch
```

## 🔄 Async Operations Flow (createAsyncThunk)

```
🌐 API Integration Pattern:

┌────────────────────────────────────────────────────────────────┐
│ 📤 Dispatch Async Thunk                                       │
│     dispatch(fetchTodos(userId))                               │
└─────────────────────┬──────────────────────────────────────────┘
                      │
                      ▼
┌────────────────────────────────────────────────────────────────┐
│ ⏳ Pending State                                               │
│     • loading: true                                            │
│     • error: null                                              │
└─────────────────────┬──────────────────────────────────────────┘
                      │
                      ▼
┌────────────────────────────────────────────────────────────────┐
│ 🌐 API Call Execution                                          │
│     • HTTP Request                                             │
│     • Network Communication                                    │
│     • Response Processing                                      │
└─────────────────────┬──────────────────────────────────────────┘
                      │
         ┌────────────┴─────────────┐
         ▼                          ▼
┌─────────────────────┐    ┌─────────────────────┐
│ ✅ Fulfilled        │    │ ❌ Rejected         │
│   • loading: false  │    │   • loading: false  │
│   • data: payload   │    │   • error: message  │
│   • error: null     │    │   • data: unchanged │
└─────────────────────┘    └─────────────────────┘
         │                          │
         └────────────┬─────────────┘
                      ▼
┌────────────────────────────────────────────────────────────────┐
│ 🎨 Component Re-render                                         │
│     • Updated UI based on new state                            │
│     • Loading indicators removed                               │
│     • Error messages displayed if needed                       │
└────────────────────────────────────────────────────────────────┘
```

## 📋 TypeScript Type Definitions

```typescript
// types/counter.types.ts
// กำหนด interface สำหรับ Counter state
export interface CounterState {
  value: number;           // ค่าปัจจุบันของ counter
  step: number;            // ขั้นตอนของการเพิ่ม/ลด
  history: HistoryItem[];  // ประวัติการกระทำ
}

// กำหนด interface สำหรับรายการประวัติ
export interface HistoryItem {
  action: string;          // คำอธิบายการกระทำ
  timestamp: number;       // เวลาที่ทำการกระทำ
}
```

```typescript
// types/todo.types.ts
// กำหนดชนิดข้อมูล Todo ที่อนุญาต
export type TodoPriority = 'low' | 'medium' | 'high';
export type TodoFilter = 'all' | 'completed' | 'pending';
export type LoadingState = 'idle' | 'pending' | 'fulfilled' | 'rejected';

// กำหนด interface สำหรับ Todo item
export interface Todo {
  id: number;              // รหัสเฉพาะของ todo
  text: string;            // ข้อความของ todo
  completed: boolean;      // สถานะการเสร็จสิ้น
  priority: TodoPriority;  // ระดับความสำคัญ
  createdAt: string;       // วันเวลาที่สร้าง
  updatedAt?: string;      // วันเวลาที่อัปเดต (optional)
}

// กำหนด interface สำหรับ Todo state
export interface TodoState {
  items: Todo[];           // รายการ todos ทั้งหมด
  filter: TodoFilter;      // การกรองปัจจุบัน
  loading: boolean;        // สถานะการโหลด
  error: string | null;    // ข้อความ error
  lastUpdated: string | null; // เวลาอัปเดตล่าสุด
}

// กำหนด interface สำหรับสร้าง todo ใหม่
export interface CreateTodoRequest {
  text: string;
  priority?: TodoPriority;
  userId?: number;
}

// กำหนด interface สำหรับอัปเดต todo
export interface UpdateTodoRequest {
  id: number;
  updates: Partial<Omit<Todo, 'id' | 'createdAt'>>;
}
```

```typescript
// types/user.types.ts
// กำหนด interface สำหรับข้อมูลผู้ใช้
export interface User {
  id: number;              // รหัสผู้ใช้
  email: string;           // อีเมล
  name: string;            // ชื่อผู้ใช้
  avatar?: string;         // รูปโปรไฟล์ (optional)
  role: UserRole;          // บทบาทของผู้ใช้
  createdAt: string;       // วันที่สร้างบัญชี
  lastLoginAt?: string;    // เข้าสู่ระบบล่าสุด (optional)
}

// กำหนดบทบาทผู้ใช้
export type UserRole = 'admin' | 'user' | 'moderator';
export type Theme = 'light' | 'dark' | 'auto';
export type Language = 'en' | 'th' | 'es' | 'fr';

// กำหนด interface สำหรับการตั้งค่าผู้ใช้
export interface UserPreferences {
  theme: Theme;            // ธีม UI
  language: Language;      // ภาษา
  notifications: boolean;  // การแจ้งเตือน
  autoSave: boolean;       // บันทึกอัตโนมัติ
}

// กำหนด interface สำหรับ User state
export interface UserState {
  currentUser: User | null;        // ข้อมูลผู้ใช้ปัจจุบัน
  isAuthenticated: boolean;        // สถานะการล็อกอิน
  loading: boolean;                // สถานะการโหลด
  error: string | null;            // ข้อความ error
  preferences: UserPreferences;    // การตั้งค่าผู้ใช้
}

// กำหนด interface สำหรับการ login
export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

// กำหนด interface สำหรับ response จาก API
export interface AuthResponse {
  user: User;
  token: string;
  refreshToken?: string;
  expiresIn: number;
}
```

```typescript
// types/api.types.ts
// กำหนด interface สำหรับ API responses
export interface ApiResponse<T> {
  success: boolean;        // สถานะความสำเร็จ
  data: T;                // ข้อมูลที่ได้รับ
  message?: string;        // ข้อความเพิ่มเติม (optional)
  errors?: string[];       // รายการ errors (optional)
}

export interface ApiError {
  message: string;         // ข้อความ error
  code?: string;          // รหัส error (optional)
  status?: number;        // HTTP status code (optional)
}

// กำหนด interface สำหรับ pagination
export interface PaginationParams {
  page: number;           // หน้าปัจจุบัน
  limit: number;          // จำนวนต่อหน้า
  sortBy?: string;        // เรียงลำดับ (optional)
  sortOrder?: 'asc' | 'desc'; // ทิศทางการเรียง (optional)
}

export interface PaginatedResponse<T> {
  data: T[];              // ข้อมูลในหน้านี้
  total: number;          // จำนวนทั้งหมด
  page: number;           // หน้าปัจจุบัน
  limit: number;          // จำนวนต่อหน้า
  totalPages: number;     // จำนวนหน้าทั้งหมด
}
```

## 1️⃣ Store Configuration (store/index.ts)

```typescript
// store/index.ts
// นำเข้า Redux Toolkit และ reducers
import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './slices/counterSlice';
import todoReducer from './slices/todoSlice';
import userReducer from './slices/userSlice';
// นำเข้า middleware เพิ่มเติม
export { setupListeners } from '@reduxjs/toolkit/query';

// กำหนดและสร้าง Redux store ด้วย configureStore
export const store = configureStore({
  reducer: {
    counter: counterReducer,   // เพิ่ม counter reducer ลงใน store
    todos: todoReducer,        // เพิ่ม todo reducer ลงใน store
    user: userReducer,         // เพิ่ม user reducer ลงใน store
  },
  
  // กำหนด middleware - Redux Toolkit จัดการให้โดยอัตโนมัติ
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // ตั้งค่า serializable check - สำหรับการตรวจสอบข้อมูลที่สามารถ serialize ได้
      serializableCheck: {
        // ข้าม actions ที่ไม่ต้องตรวจสอบ (เช่น Redux Persist)
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
        // ข้าม field paths ที่ไม่ต้องตรวจสอบ
        ignoredActionsPaths: ['meta.arg', 'payload.timestamp'],
      },
      // เปิดใช้งาน immutability check สำหรับ development
      immutableCheck: {
        warnAfter: 128, // แจ้งเตือนถ้าการตรวจสอบใช้เวลานานเกิน 128ms
      },
    }),
  
  // เปิด Redux DevTools ในโหมด development เท่านั้น
  devTools: process.env.NODE_ENV !== 'production',
});

// เปิดใช้งาน listener middleware สำหรับ RTK Query (optional)
// setupListeners(store.dispatch);

// TypeScript types - กำหนด types สำหรับใช้งานใน components
export type RootState = ReturnType<typeof store.getState>; // ชนิดของ state ทั้งหมด
export type AppDispatch = typeof store.dispatch;           // ชนิดของ dispatch function

// Export store เพื่อใช้ใน Provider
export default store;
```

```typescript
// store/hooks.ts
// สร้าง typed hooks สำหรับใช้ใน components
import { useDispatch, useSelector } from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';
import type { RootState, AppDispatch } from './index';

// ใช้ hooks เหล่านี้แทน useDispatch และ useSelector
// เพื่อให้มี TypeScript type safety
export const useAppDispatch = (): AppDispatch => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// Custom hooks สำหรับจัดการ async actions
export const useAsyncAction = () => {
  const dispatch = useAppDispatch();
  
  // ฟังก์ชันจัดการ async action พร้อม error handling
  const executeAsync = async <T>(
    asyncAction: any,
    onSuccess?: (result: T) => void,
    onError?: (error: string) => void
  ) => {
    try {
      // dispatch async action และรอผลลัพธ์
      const result = await dispatch(asyncAction).unwrap();
      // เรียก callback เมื่อสำเร็จ
      if (onSuccess) onSuccess(result);
      return result;
    } catch (error) {
      // จัดการ error และเรียก callback
      const errorMessage = error as string;
      if (onError) onError(errorMessage);
      throw error;
    }
  };
  
  return { executeAsync };
};
```

## 2️⃣ Counter Slice (store/slices/counterSlice.ts)

```typescript
// store/slices/counterSlice.ts
// นำเข้า Redux Toolkit และ PayloadAction
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
// นำเข้า types
import { CounterState, HistoryItem } from '../../types/counter.types';
import { RootState } from '../index';

// Initial state - กำหนดค่าเริ่มต้นของ counter
const initialState: CounterState = {
  value: 0,        // ค่าเริ่มต้นของ counter
  step: 1,         // ขั้นตอนเริ่มต้น
  history: [],     // ประวัติการกระทำเริ่มต้นเป็น array ว่าง
};

// สร้าง slice ด้วย createSlice พร้อม reducers และ actions
const counterSlice = createSlice({
  name: 'counter',        // ชื่อของ slice
  initialState,           // ค่าเริ่มต้น
  reducers: {
    // Simple action - เพิ่มค่าตาม step
    increment: (state: CounterState) => {
      state.value += state.step;  // เพิ่มค่าตาม step size
      // บันทึกประวัติการกระทำ
      state.history.push({ 
        action: 'increment', 
        timestamp: Date.now() 
      });
    },
    
    // ลดค่าตาม step
    decrement: (state: CounterState) => {
      state.value -= state.step;  // ลดค่าตาม step size
      // บันทึกประวัติการกระทำ
      state.history.push({ 
        action: 'decrement', 
        timestamp: Date.now() 
      });
    },
    
    // Action with payload - เพิ่มค่าตามจำนวนที่กำหนด
    incrementByAmount: (state: CounterState, action: PayloadAction<number>) => {
      state.value += action.payload;  // เพิ่มค่าตาม payload
      // บันทึกประวัติพร้อมจำนวนที่เพิ่ม
      state.history.push({ 
        action: `increment by ${action.payload}`, 
        timestamp: Date.now() 
      });
    },
    
    // กำหนดค่าโดยตรง
    setValue: (state: CounterState, action: PayloadAction<number>) => {
      state.value = action.payload;   // ตั้งค่าใหม่ตาม payload
      // บันทึกประวัติการตั้งค่า
      state.history.push({ 
        action: `set to ${action.payload}`, 
        timestamp: Date.now() 
      });
    },
    
    // เปลี่ยนขนาด step
    setStep: (state: CounterState, action: PayloadAction<number>) => {
      // ตรวจสอบว่าค่าที่ใส่มาเป็นค่าบวก
      const newStep = action.payload > 0 ? action.payload : 1;
      state.step = newStep;
    },
    
    // รีเซ็ต counter กลับไปค่าเริ่มต้น
    reset: (state: CounterState) => {
      state.value = 0;      // รีเซ็ตค่า
      state.step = 1;       // รีเซ็ต step
      state.history = [];   // ล้างประวัติ
    },
    
    // ล้างประวัติเฉพาะ
    clearHistory: (state: CounterState) => {
      state.history = [];   // ล้าง array ประวัติ
    },
  },
});

// Export actions - ส่งออก actions สำหรับใช้ใน components
export const { 
  increment,          // action สำหรับเพิ่มค่า
  decrement,          // action สำหรับลดค่า
  incrementByAmount,  // action สำหรับเพิ่มค่าตามจำนวน
  setValue,           // action สำหรับตั้งค่าใหม่
  setStep,            // action สำหรับเปลี่ยน step
  reset,              // action สำหรับรีเซ็ต
  clearHistory        // action สำหรับล้างประวัติ
} = counterSlice.actions;

// Selectors - ฟังก์ชันสำหรับดึงข้อมูลจาก state

// ดึงค่าปัจจุบันของ counter
export const selectCount = (state: RootState): number => state.counter.value;

// ดึงขนาด step ปัจจุบัน
export const selectStep = (state: RootState): number => state.counter.step;

// ดึงประวัติการกระทำทั้งหมด
export const selectHistory = (state: RootState): HistoryItem[] => state.counter.history;

// Computed selectors - selectors ที่คำนวณค่าจาก state

// ดึงจำนวนประวัติทั้งหมด
export const selectHistoryCount = (state: RootState): number => 
  state.counter.history.length;

// ดึงประวัติล่าสุด (5 รายการล่าสุด)
export const selectRecentHistory = (state: RootState): HistoryItem[] => 
  state.counter.history.slice(-5);

// ตรวจสอบว่า counter เป็นค่าบวกหรือลบ
export const selectIsPositive = (state: RootState): boolean => 
  state.counter.value > 0;

// Export reducer - ส่งออก reducer สำหรับ configure store
export default counterSlice.reducer;
```

## 3️⃣ Todo Slice with Async Actions (store/slices/todoSlice.ts)

```typescript
// store/slices/todoSlice.ts
// นำเข้า Redux Toolkit functions และ types
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
// นำเข้า types ที่กำหนดไว้
import { 
  Todo, 
  TodoState, 
  TodoFilter, 
  TodoPriority, 
  CreateTodoRequest, 
  UpdateTodoRequest 
} from '../../types/todo.types';
import { ApiResponse, ApiError } from '../../types/api.types';
import { RootState } from '../index';

// Async thunk สำหรับดึง todos จาก API
export const fetchTodos = createAsyncThunk<
  Todo[],                    // Return type - array ของ Todo
  number,                    // Argument type - userId เป็น number
  { rejectValue: string }    // Error type - string error message
>(
  'todos/fetchTodos',        // Action type name
  async (userId: number, { rejectWithValue }) => {
    try {
      // เรียก API เพื่อดึง todos ของ user
      const response = await fetch(`/api/todos/${userId}`, {
        headers: {
          'Content-Type': 'application/json',
          // เพิ่ม Authorization header หากมี token
          'Authorization': `Bearer ${localStorage.getItem('token') || ''}`,
        },
      });
      
      // ตรวจสอบสถานะ response
      if (!response.ok) {
        const errorData: ApiError = await response.json();
        throw new Error(errorData.message || 'Failed to fetch todos');
      }
      
      // แปลง response เป็น JSON และส่งกลับ
      const data: ApiResponse<Todo[]> = await response.json();
      return data.data;  // ส่งกลับเฉพาะ todos array
    } catch (error) {
      // จัดการ error และส่งกลับ error message
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      return rejectWithValue(errorMessage);
    }
  }
);

// Async thunk สำหรับเพิ่ม todo ใหม่
export const addTodoAsync = createAsyncThunk<
  Todo,                      // Return type - Todo object ที่สร้างใหม่
  CreateTodoRequest,         // Argument type - ข้อมูลสำหรับสร้าง todo
  { rejectValue: string }    // Error type
>(
  'todos/addTodo',
  async (todoData: CreateTodoRequest, { rejectWithValue }) => {
    try {
      // ส่ง POST request เพื่อสร้าง todo ใหม่
      const response = await fetch('/api/todos', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token') || ''}`,
        },
        body: JSON.stringify(todoData),  // แปลง object เป็น JSON string
      });
      
      // ตรวจสอบสถานะ response
      if (!response.ok) {
        const errorData: ApiError = await response.json();
        throw new Error(errorData.message || 'Failed to add todo');
      }
      
      // ส่งกลับ todo ที่สร้างใหม่
      const data: ApiResponse<Todo> = await response.json();
      return data.data;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      return rejectWithValue(errorMessage);
    }
  }
);

// Async thunk สำหรับอัปเดต todo
export const updateTodoAsync = createAsyncThunk<
  Todo,                      // Return type - Todo object ที่อัปเดตแล้ว
  UpdateTodoRequest,         // Argument type - ข้อมูลสำหรับอัปเดต
  { rejectValue: string }
>(
  'todos/updateTodo',
  async ({ id, updates }: UpdateTodoRequest, { rejectWithValue }) => {
    try {
      // ส่ง PUT request เพื่ออัปเดต todo
      const response = await fetch(`/api/todos/${id}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token') || ''}`,
        },
        body: JSON.stringify(updates),
      });
      
      if (!response.ok) {
        const errorData: ApiError = await response.json();
        throw new Error(errorData.message || 'Failed to update todo');
      }
      
      const data: ApiResponse<Todo> = await response.json();
      return data.data;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      return rejectWithValue(errorMessage);
    }
  }
);

// Async thunk สำหรับลบ todo
export const deleteTodoAsync = createAsyncThunk<
  number,                    // Return type - ID ของ todo ที่ลบ
  number,                    // Argument type - ID ของ todo ที่จะลบ
  { rejectValue: string }
>(
  'todos/deleteTodo',
  async (todoId: number, { rejectWithValue }) => {
    try {
      // ส่ง DELETE request
      const response = await fetch(`/api/todos/${todoId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token') || ''}`,
        },
      });
      
      if (!response.ok) {
        const errorData: ApiError = await response.json();
        throw new Error(errorData.message || 'Failed to delete todo');
      }
      
      // ส่งกลับ ID ของ todo ที่ลบแล้ว
      return todoId;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      return rejectWithValue(errorMessage);
    }
  }
);

// Initial state - กำหนดค่าเริ่มต้นของ todo state
const initialState: TodoState = {
  items: [],                    // รายการ todos เริ่มต้นเป็น array ว่าง
  filter: 'all',                // การกรองเริ่มต้นแสดงทั้งหมด
  loading: false,               // สถานะการโหลดเริ่มต้นเป็น false
  error: null,                  // ไม่มี error เริ่มต้น
  lastUpdated: null,            // ยังไม่มีการอัปเดต
};

// สร้าง todo slice ด้วย createSlice
const todoSlice = createSlice({
  name: 'todos',               // ชื่อของ slice
  initialState,                // ค่าเริ่มต้น
  reducers: {
    // Synchronous actions - actions ที่ทำงานทันที
    
    // เพิ่ม todo ใหม่แบบ local (ไม่ต้องเรียก API)
    addTodo: (state: TodoState, action: PayloadAction<CreateTodoRequest>) => {
      // สร้าง todo object ใหม่
      const newTodo: Todo = {
        id: Date.now(),                           // ใช้ timestamp เป็น unique ID
        text: action.payload.text,                // ข้อความจาก payload
        completed: false,                         // เริ่มต้นยังไม่เสร็จ
        createdAt: new Date().toISOString(),      // บันทึกเวลาสร้าง
        priority: action.payload.priority || 'medium', // ใช้ priority จาก payload หรือ default
      };
      // เพิ่ม todo ใหม่ลงใน array
      state.items.push(newTodo);
      // อัปเดตเวลาอัปเดตล่าสุด
      state.lastUpdated = new Date().toISOString();
    },
    
    // สลับสถานะ completed ของ todo
    toggleTodo: (state: TodoState, action: PayloadAction<number>) => {
      // ค้นหา todo ตาม ID
      const todo = state.items.find(item => item.id === action.payload);
      if (todo) {
        // สลับสถานะ completed
        todo.completed = !todo.completed;
        // บันทึกเวลาอัปเดต
        todo.updatedAt = new Date().toISOString();
        state.lastUpdated = new Date().toISOString();
      }
    },
    
    // ลบ todo ตาม ID
    deleteTodo: (state: TodoState, action: PayloadAction<number>) => {
      // กรองเอาเฉพาะ todos ที่ ID ไม่ตรงกับที่ต้องการลบ
      state.items = state.items.filter(item => item.id !== action.payload);
      state.lastUpdated = new Date().toISOString();
    },
    
    // อัปเดตข้อมูล todo
    updateTodo: (state: TodoState, action: PayloadAction<UpdateTodoRequest>) => {
      // แยก id และ updates ออกจาก payload
      const { id, updates } = action.payload;
      // ค้นหา todo ที่ต้องการอัปเดต
      const todo = state.items.find(item => item.id === id);
      if (todo) {
        // รวม updates เข้ากับ todo object
        Object.assign(todo, updates);
        todo.updatedAt = new Date().toISOString();
        state.lastUpdated = new Date().toISOString();
      }
    },
    
    // เปลี่ยน filter สำหรับการแสดง
    setFilter: (state: TodoState, action: PayloadAction<TodoFilter>) => {
      state.filter = action.payload;
    },
    
    // ล้าง todos ที่เสร็จแล้วทั้งหมด
    clearCompleted: (state: TodoState) => {
      // เก็บเฉพาะ todos ที่ยังไม่เสร็จ
      state.items = state.items.filter(item => !item.completed);
      state.lastUpdated = new Date().toISOString();
    },
    
    // จัดเรียงลำดับ todos ใหม่ (เช่น drag & drop)
    reorderTodos: (state: TodoState, action: PayloadAction<{ startIndex: number; endIndex: number }>) => {
      const { startIndex, endIndex } = action.payload;
      // ย้าย item จากตำแหน่งเดิม
      const [removed] = state.items.splice(startIndex, 1);
      // ใส่ลงในตำแหน่งใหม่
      state.items.splice(endIndex, 0, removed);
      state.lastUpdated = new Date().toISOString();
    },
    
    // ล้าง error ออกจาก state
    clearError: (state: TodoState) => {
      state.error = null;
    },
  },
  
  
  // extraReducers - จัดการ async actions (จาก createAsyncThunk)
  extraReducers: (builder) => {
    builder
      // === fetchTodos async thunk ===
      
      // เมื่อเริ่มดึง todos จาก API
      .addCase(fetchTodos.pending, (state: TodoState) => {
        state.loading = true;    // ตั้งสถานะเป็นกำลังโหลด
        state.error = null;      // ล้าง error ที่มีอยู่ก่อนหน้า
      })
      // เมื่อดึง todos สำเร็จ
      .addCase(fetchTodos.fulfilled, (state: TodoState, action) => {
        state.loading = false;               // หยุดการโหลด
        state.items = action.payload;        // เก็บ todos จาก API response
        state.lastUpdated = new Date().toISOString(); // อัปเดตเวลา
      })
      // เมื่อดึง todos ไม่สำเร็จ
      .addCase(fetchTodos.rejected, (state: TodoState, action) => {
        state.loading = false;               // หยุดการโหลด
        state.error = action.payload || 'Failed to fetch todos'; // เก็บ error message
      })
      
      // === addTodoAsync thunk ===
      
      // เมื่อเริ่มเพิ่ม todo
      .addCase(addTodoAsync.pending, (state: TodoState) => {
        state.loading = true;    // แสดง loading state
        state.error = null;      // ล้าง error
      })
      // เมื่อเพิ่ม todo สำเร็จ
      .addCase(addTodoAsync.fulfilled, (state: TodoState, action) => {
        state.loading = false;               // หยุดการโหลด
        state.items.push(action.payload);    // เพิ่ม todo ใหม่จาก API
        state.lastUpdated = new Date().toISOString();
      })
      // เมื่อเพิ่ม todo ไม่สำเร็จ
      .addCase(addTodoAsync.rejected, (state: TodoState, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to add todo';
      })
      
      // === updateTodoAsync thunk ===
      
      .addCase(updateTodoAsync.pending, (state: TodoState) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTodoAsync.fulfilled, (state: TodoState, action) => {
        state.loading = false;
        // หา index ของ todo ที่อัปเดต
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          // แทนที่ด้วย todo ที่อัปเดตแล้ว
          state.items[index] = action.payload;
        }
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(updateTodoAsync.rejected, (state: TodoState, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to update todo';
      })
      
      // === deleteTodoAsync thunk ===
      
      .addCase(deleteTodoAsync.pending, (state: TodoState) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteTodoAsync.fulfilled, (state: TodoState, action) => {
        state.loading = false;
        // ลบ todo ออกจาก array ตาม ID ที่ได้รับจาก API
        state.items = state.items.filter(item => item.id !== action.payload);
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(deleteTodoAsync.rejected, (state: TodoState, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to delete todo';
      });
  },
});

// Export actions - ส่งออก synchronous actions สำหรับใช้ใน components
export const { 
  addTodo,          // action สำหรับเพิ่ม todo แบบ local
  toggleTodo,       // action สำหรับสลับสถานะ completed
  deleteTodo,       // action สำหรับลบ todo แบบ local
  updateTodo,       // action สำหรับอัปเดต todo แบบ local
  setFilter,        // action สำหรับเปลี่ยน filter
  clearCompleted,   // action สำหรับลบ todos ที่เสร็จแล้ว
  reorderTodos,     // action สำหรับจัดเรียงลำดับใหม่
  clearError        // action สำหรับลบ error
} = todoSlice.actions;

// Selectors - ฟังก์ชันสำหรับดึงข้อมูลจาก state อย่างมีประสิทธิภาพ

// ดึง todos ทั้งหมด
export const selectAllTodos = (state: RootState): Todo[] => 
  state.todos.items;

// ดึง todos ตาม filter ที่เลือก
export const selectTodosByFilter = (state: RootState): Todo[] => {
  const { items, filter } = state.todos;
  
  switch (filter) {
    case 'completed':
      // ส่งกลับเฉพาะ todos ที่เสร็จแล้ว
      return items.filter(todo => todo.completed);
    case 'pending':
      // ส่งกลับเฉพาะ todos ที่ยังไม่เสร็จ
      return items.filter(todo => !todo.completed);
    default:
      // ส่งกลับ todos ทั้งหมด
      return items;
  }
};

// ดึงสถิติของ todos
export const selectTodosStats = (state: RootState) => {
  const items = state.todos.items;
  
  // คำนวณสถิติต่างๆ
  const completed = items.filter(todo => todo.completed).length;
  const total = items.length;
  const pending = total - completed;
  
  return {
    total,              // จำนวนทั้งหมด
    completed,          // จำนวนที่เสร็จแล้ว
    pending,            // จำนวนที่ยังไม่เสร็จ
    completionRate: total > 0 ? (completed / total) * 100 : 0, // เปอร์เซ็นต์ที่เสร็จ
  };
};

// ดึง todos ตาม priority
export const selectTodosByPriority = (state: RootState) => {
  const items = state.todos.items;
  
  return {
    high: items.filter(todo => todo.priority === 'high'),
    medium: items.filter(todo => todo.priority === 'medium'),
    low: items.filter(todo => todo.priority === 'low'),
  };
};

// ดึง todo ตาม ID
export const selectTodoById = (state: RootState, todoId: number): Todo | undefined =>
  state.todos.items.find(todo => todo.id === todoId);

// ดึงสถานะ loading
export const selectTodosLoading = (state: RootState): boolean => 
  state.todos.loading;

// ดึง error message
export const selectTodosError = (state: RootState): string | null => 
  state.todos.error;

// ดึง filter ปัจจุบัน
export const selectCurrentFilter = (state: RootState): TodoFilter => 
  state.todos.filter;

// ดึงเวลาอัปเดตล่าสุด
export const selectLastUpdated = (state: RootState): string | null => 
  state.todos.lastUpdated;

// ตรวจสอบว่ามี todos หรือไม่
export const selectHasTodos = (state: RootState): boolean => 
  state.todos.items.length > 0;

// ดึง todos ที่สร้างวันนี้
export const selectTodaysTodos = (state: RootState): Todo[] => {
  const today = new Date().toDateString();
  return state.todos.items.filter(todo => 
    new Date(todo.createdAt).toDateString() === today
  );
};

// Memoized selectors สำหรับ performance optimization
import { createSelector } from '@reduxjs/toolkit';

// ใช้ createSelector เพื่อ memoize การคำนวณที่ซับซ้อน
export const selectSortedTodos = createSelector(
  [selectAllTodos, (state: RootState, sortBy: keyof Todo) => sortBy],
  (todos, sortBy) => {
    // เรียงลำดับ todos ตาม field ที่กำหนด
    return [...todos].sort((a, b) => {
      const aValue = a[sortBy];
      const bValue = b[sortBy];
      
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return aValue.localeCompare(bValue);
      }
      
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return aValue - bValue;
      }
      
      return 0;
    });
  }
);

// Export reducer - ส่งออก reducer สำหรับ configure store
export default todoSlice.reducer;
```

## 4. User Authentication Slice (store/slices/userSlice.js)

```javascript
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async login
export const loginUser = createAsyncThunk(
  'user/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Login failed');
      }
      
      const data = await response.json();
      
      // Store token in localStorage
      localStorage.setItem('token', data.token);
      
      return data.user;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Async logout
export const logoutUser = createAsyncThunk(
  'user/logout',
  async (_, { rejectWithValue }) => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });
      
      localStorage.removeItem('token');
      return null;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  currentUser: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  preferences: {
    theme: 'light',
    language: 'en',
    notifications: true,
  },
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    
    updateProfile: (state, action) => {
      if (state.currentUser) {
        Object.assign(state.currentUser, action.payload);
      }
    },
    
    updatePreferences: (state, action) => {
      Object.assign(state.preferences, action.payload);
    },
    
    setTheme: (state, action) => {
      state.preferences.theme = action.payload;
    },
  },
  
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.currentUser = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.isAuthenticated = false;
      })
      
      // Logout
      .addCase(logoutUser.fulfilled, (state) => {
        state.currentUser = null;
        state.isAuthenticated = false;
        state.error = null;
      });
  },
});

export const { clearError, updateProfile, updatePreferences, setTheme } = userSlice.actions;

// Selectors
export const selectCurrentUser = (state) => state.user.currentUser;
export const selectIsAuthenticated = (state) => state.user.isAuthenticated;
export const selectUserLoading = (state) => state.user.loading;
export const selectUserError = (state) => state.user.error;
export const selectUserPreferences = (state) => state.user.preferences;

export default userSlice.reducer;
```

## 5. React Components using Redux

```jsx
// App.js - Provider Setup
import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import Counter from './components/Counter';
import TodoList from './components/TodoList';
import UserProfile from './components/UserProfile';

function App() {
  return (
    <Provider store={store}>
      <div className="app">
        <h1>Redux Toolkit Example</h1>
        <UserProfile />
        <Counter />
        <TodoList />
      </div>
    </Provider>
  );
}

export default App;
```

```jsx
// components/Counter.jsx
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  increment, 
  decrement, 
  incrementByAmount, 
  setValue,
  setStep,
  reset,
  clearHistory,
  selectCount,
  selectStep,
  selectHistory
} from '../store/slices/counterSlice';

const Counter = () => {
  const count = useSelector(selectCount);
  const step = useSelector(selectStep);
  const history = useSelector(selectHistory);
  const dispatch = useDispatch();
  
  const [inputValue, setInputValue] = useState('');

  const handleIncrementByAmount = () => {
    const amount = parseInt(inputValue);
    if (!isNaN(amount)) {
      dispatch(incrementByAmount(amount));
      setInputValue('');
    }
  };

  return (
    <div className="counter">
      <h2>Counter: {count}</h2>
      
      <div className="controls">
        <button onClick={() => dispatch(decrement())}>
          - {step}
        </button>
        
        <button onClick={() => dispatch(increment())}>
          + {step}
        </button>
        
        <input
          type="number"
          value={step}
          onChange={(e) => dispatch(setStep(parseInt(e.target.value) || 1))}
          placeholder="Step size"
        />
      </div>
      
      <div className="custom-increment">
        <input
          type="number"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Amount to add"
        />
        <button onClick={handleIncrementByAmount}>
          Add Amount
        </button>
      </div>
      
      <div className="actions">
        <button onClick={() => dispatch(setValue(0))}>
          Set to 0
        </button>
        <button onClick={() => dispatch(reset())}>
          Reset All
        </button>
      </div>
      
      <div className="history">
        <h3>History ({history.length})</h3>
        <button onClick={() => dispatch(clearHistory())}>
          Clear History
        </button>
        <ul>
          {history.slice(-5).map((item, index) => (
            <li key={index}>
              {item.action} at {new Date(item.timestamp).toLocaleTimeString()}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Counter;
```

```jsx
// components/TodoList.jsx
import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  fetchTodos,
  addTodo,
  addTodoAsync,
  toggleTodo,
  deleteTodo,
  setFilter,
  clearCompleted,
  selectTodosByFilter,
  selectTodosStats,
  selectTodosLoading,
  selectTodosError,
} from '../store/slices/todoSlice';

const TodoList = () => {
  const dispatch = useDispatch();
  const todos = useSelector(selectTodosByFilter);
  const stats = useSelector(selectTodosStats);
  const loading = useSelector(selectTodosLoading);
  const error = useSelector(selectTodosError);
  const filter = useSelector(state => state.todos.filter);
  
  const [newTodo, setNewTodo] = useState('');
  const [priority, setPriority] = useState('medium');

  useEffect(() => {
    // Fetch todos when component mounts
    dispatch(fetchTodos(1)); // userId = 1
  }, [dispatch]);

  const handleAddTodo = () => {
    if (newTodo.trim()) {
      // Use async action for API call
      dispatch(addTodoAsync({ 
        text: newTodo.trim(), 
        priority 
      }));
      
      // Or use synchronous action for local state only
      // dispatch(addTodo({ text: newTodo.trim(), priority }));
      
      setNewTodo('');
    }
  };

  if (loading) return <div>Loading todos...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="todo-list">
      <h2>Todo List</h2>
      
      {/* Stats */}
      <div className="stats">
        <span>Total: {stats.total}</span>
        <span>Completed: {stats.completed}</span>
        <span>Pending: {stats.pending}</span>
      </div>

      {/* Add Todo */}
      <div className="add-todo">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Enter new todo..."
          onKeyPress={(e) => e.key === 'Enter' && handleAddTodo()}
        />
        
        <select 
          value={priority} 
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        
        <button onClick={handleAddTodo}>Add Todo</button>
      </div>

      {/* Filters */}
      <div className="filters">
        {['all', 'pending', 'completed'].map(filterType => (
          <button
            key={filterType}
            className={filter === filterType ? 'active' : ''}
            onClick={() => dispatch(setFilter(filterType))}
          >
            {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
          </button>
        ))}
        
        {stats.completed > 0 && (
          <button onClick={() => dispatch(clearCompleted())}>
            Clear Completed
          </button>
        )}
      </div>

      {/* Todo Items */}
      <div className="todos">
        {todos.map(todo => (
          <div 
            key={todo.id} 
            className={`todo-item ${todo.completed ? 'completed' : ''} priority-${todo.priority}`}
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => dispatch(toggleTodo(todo.id))}
            />
            <span className="todo-text">{todo.text}</span>
            <span className="priority">{todo.priority}</span>
            <button 
              onClick={() => dispatch(deleteTodo(todo.id))}
              className="delete-btn"
            >
              Delete
            </button>
          </div>
        ))}
        
        {todos.length === 0 && (
          <div className="empty-state">No todos found</div>
        )}
      </div>
    </div>
  );
};

export default TodoList;
```

## 4️⃣ React Components using Redux TypeScript

```tsx
// App.tsx - Provider Setup
import React from 'react';
// นำเข้า Redux Provider สำหรับเชื่อมต่อ store กับ React components
import { Provider } from 'react-redux';
// นำเข้า store ที่กำหนดค่าแล้ว
import { store } from './store';
// นำเข้า components ต่างๆ
import Counter from './components/Counter';
import TodoList from './components/TodoList';
import UserProfile from './components/UserProfile';

// Main App component
function App(): JSX.Element {
  return (
    // Provider component ทำให้ทุก child components สามารถเข้าถึง Redux store ได้
    <Provider store={store}>
      <div className="app">
        <header>
          <h1>Redux Toolkit TypeScript Example</h1>
        </header>
        
        <main>
          {/* Components ที่ใช้ Redux state */}
          <UserProfile />    {/* แสดงข้อมูลผู้ใช้และการ authentication */}
          <Counter />        {/* Counter component พร้อม history */}
          <TodoList />       {/* Todo management system */}
        </main>
      </div>
    </Provider>
  );
}

export default App;
```

```tsx
// components/Counter.tsx
import React, { useState, useCallback } from 'react';
// นำเข้า typed hooks
import { useAppDispatch, useAppSelector } from '../store/hooks';
// นำเข้า actions และ selectors
import { 
  increment, 
  decrement, 
  incrementByAmount, 
  setValue,
  setStep,
  reset,
  clearHistory,
  selectCount,
  selectStep,
  selectHistory,
  selectHistoryCount,
  selectRecentHistory,
  selectIsPositive
} from '../store/slices/counterSlice';

// Counter component interface
interface CounterProps {
  className?: string;
  maxValue?: number;
  minValue?: number;
}

const Counter: React.FC<CounterProps> = ({ 
  className = '',
  maxValue = 999,
  minValue = -999
}) => {
  // ใช้ typed selectors เพื่อดึงข้อมูลจาก store
  const count = useAppSelector(selectCount);              // ค่าปัจจุบันของ counter
  const step = useAppSelector(selectStep);               // ขนาด step
  const history = useAppSelector(selectHistory);         // ประวัติทั้งหมด
  const historyCount = useAppSelector(selectHistoryCount); // จำนวนประวัติ
  const recentHistory = useAppSelector(selectRecentHistory); // ประวัติล่าสุด 5 รายการ
  const isPositive = useAppSelector(selectIsPositive);   // ตรวจสอบว่าเป็นค่าบวก
  
  // ใช้ typed dispatch hook
  const dispatch = useAppDispatch();
  
  // Local state สำหรับ input
  const [inputValue, setInputValue] = useState<string>('');
  const [customStep, setCustomStep] = useState<string>(step.toString());

  // Event handlers พร้อม validation
  const handleIncrementByAmount = useCallback(() => {
    const amount = parseInt(inputValue, 10);
    // ตรวจสอบว่าค่าที่ใส่เป็นตัวเลขและไม่เกิน maxValue
    if (!isNaN(amount) && count + amount <= maxValue) {
      dispatch(incrementByAmount(amount));
      setInputValue(''); // ลบค่าใน input หลังจากใช้งาน
    }
  }, [inputValue, count, maxValue, dispatch]);

  const handleSetStep = useCallback(() => {
    const newStep = parseInt(customStep, 10);
    if (!isNaN(newStep) && newStep > 0) {
      dispatch(setStep(newStep));
    }
  }, [customStep, dispatch]);

  const handleSetValue = useCallback((value: number) => {
    // ตรวจสอบ range ก่อนตั้งค่า
    if (value >= minValue && value <= maxValue) {
      dispatch(setValue(value));
    }
  }, [minValue, maxValue, dispatch]);

  // Keyboard event handler
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleIncrementByAmount();
    }
  };

  return (
    <div className={`counter ${className}`}>
      <h2>Counter: <span className={isPositive ? 'positive' : 'negative'}>{count}</span></h2>
      
      {/* Basic controls */}
      <div className="controls">
        <button 
          onClick={() => dispatch(decrement())}
          disabled={count - step < minValue} // Disable หากจะต่ำกว่า minValue
        >
          - {step}
        </button>
        
        <span className="count-display">{count}</span>
        
        <button 
          onClick={() => dispatch(increment())}
          disabled={count + step > maxValue} // Disable หากจะเกิน maxValue
        >
          + {step}
        </button>
      </div>
      
      {/* Step size control */}
      <div className="step-control">
        <label>Step size:</label>
        <input
          type="number"
          value={customStep}
          onChange={(e) => setCustomStep(e.target.value)}
          min="1"
          max="100"
        />
        <button onClick={handleSetStep}>Update Step</button>
      </div>
      
      {/* Custom increment */}
      <div className="custom-increment">
        <input
          type="number"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Amount to add..."
        />
        <button 
          onClick={handleIncrementByAmount}
          disabled={!inputValue.trim()}
        >
          Add Amount
        </button>
      </div>
      
      {/* Quick set buttons */}
      <div className="quick-actions">
        <button onClick={() => handleSetValue(0)}>Set to 0</button>
        <button onClick={() => handleSetValue(10)}>Set to 10</button>
        <button onClick={() => handleSetValue(100)}>Set to 100</button>
        <button onClick={() => dispatch(reset())}>Reset All</button>
      </div>
      
      {/* History section */}
      <div className="history">
        <h3>History ({historyCount} total)</h3>
        <button 
          onClick={() => dispatch(clearHistory())}
          disabled={historyCount === 0}
        >
          Clear History
        </button>
        
        {/* แสดงประวัติล่าสุด 5 รายการ */}
        <ul className="history-list">
          {recentHistory.map((item, index) => (
            <li key={`${item.timestamp}-${index}`}>
              <span className="action">{item.action}</span>
              <span className="time">
                {new Date(item.timestamp).toLocaleTimeString()}
              </span>
            </li>
          ))}
        </ul>
        
        {historyCount > 5 && (
          <p className="history-note">
            Showing latest 5 of {historyCount} actions
          </p>
        )}
      </div>
    </div>
  );
};

export default Counter;
```

## 📚 สรุปแนวคิดสำคัญสำหรับสอบ Final

### 🎯 **Redux Toolkit Core Concepts**

#### ✅ **Store Configuration:**
```typescript
// ⚙️ configureStore - ตั้งค่า Redux store
const store = configureStore({
  reducer: {
    feature1: feature1Reducer,  // แต่ละ feature มี reducer ของตัวเอง
    feature2: feature2Reducer,
  },
  middleware: (getDefaultMiddleware) => // Middleware configuration
    getDefaultMiddleware({
      serializableCheck: { /* config */ },
      immutableCheck: { /* config */ },
    }),
});
```

#### ✅ **Slice Creation:**
```typescript
// 🍕 createSlice - สร้าง slice พร้อม actions และ reducer
const slice = createSlice({
  name: 'featureName',      // ชื่อ feature
  initialState,             // ค่าเริ่มต้น
  reducers: {               // Sync actions
    action1: (state, action) => { /* logic */ },
    action2: (state, action) => { /* logic */ },
  },
  extraReducers: (builder) => { // Async actions handling
    builder
      .addCase(asyncAction.pending, (state) => { /* handle pending */ })
      .addCase(asyncAction.fulfilled, (state, action) => { /* handle success */ })
      .addCase(asyncAction.rejected, (state, action) => { /* handle error */ });
  },
});
```

#### ✅ **Async Actions:**
```typescript
// 🌐 createAsyncThunk - สร้าง async actions
const asyncAction = createAsyncThunk<
  ReturnType,               // ชนิดข้อมูลที่ return
  ArgumentType,             // ชนิดข้อมูลที่รับเข้ามา
  { rejectValue: ErrorType } // ชนิดข้อมูล error
>(
  'slice/actionName',
  async (arg, { rejectWithValue }) => {
    try {
      const result = await api.call(arg);
      return result;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
```

### 🔧 **TypeScript Best Practices**

#### ✅ **Type Definitions:**
```typescript
// 📋 State Interface
interface FeatureState {
  data: DataType[];
  loading: boolean;
  error: string | null;
}

// 📋 Action Payload Types
interface CreateRequest {
  name: string;
  description: string;
}

type UpdateRequest = Partial<CreateRequest>;
```

#### ✅ **Typed Hooks:**
```typescript
// 🎣 Typed Redux Hooks
export const useAppDispatch = (): AppDispatch => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

### ⚡ **Performance & Best Practices**

#### ✅ **Selectors:**
```typescript
// 🎯 Simple selectors
const selectData = (state: RootState) => state.feature.data;

// 🎯 Memoized selectors (createSelector)
const selectFilteredData = createSelector(
  [selectData, (state, filter) => filter],
  (data, filter) => data.filter(item => item.status === filter)
);
```

#### ✅ **Component Integration:**
```typescript
// 🧩 Using Redux in Components
const MyComponent: React.FC = () => {
  const data = useAppSelector(selectData);      // อ่าน state
  const dispatch = useAppDispatch();            // ส่ง actions
  
  const handleAction = useCallback(() => {      // Optimized event handlers
    dispatch(someAction(payload));
  }, [dispatch, payload]);
  
  return <div>{/* JSX */}</div>;
};
```

### 🚨 **Common Mistakes & Solutions**

#### ❌ **ข้อผิดพลาดที่พบบ่อย:**
- **Mutating state directly** - ใช้ Immer ผ่าน Redux Toolkit
- **Not handling loading states** - ต้องจัดการ pending/fulfilled/rejected
- **Missing error handling** - ต้องมี error handling ใน UI
- **Too many re-renders** - ใช้ useCallback และ memoization
- **Not using typed hooks** - ใช้ useAppSelector แทน useSelector

#### ✅ **Solutions:**
```typescript
// ✅ Correct: Using Redux Toolkit (Immer built-in)
const reducer = (state, action) => {
  state.items.push(action.payload); // ✅ Immer จะจัดการ immutability
};

// ✅ Correct: Complete async handling
.addCase(asyncAction.pending, (state) => {
  state.loading = true;
  state.error = null;
})
.addCase(asyncAction.fulfilled, (state, action) => {
  state.loading = false;
  state.data = action.payload;
})
.addCase(asyncAction.rejected, (state, action) => {
  state.loading = false;
  state.error = action.payload;
});
```

### 📝 **เทคนิคสำหรับสอบ:**
- **จำแนวคิด**: Store → Slice → Actions → Reducers → Selectors
- **เข้าใจ async flow**: pending → fulfilled/rejected
- **ใช้ TypeScript**: กำหนด types ให้ครบถ้วน
- **จัดการ state**: immutable updates ผ่าน Immer
- **Performance**: ใช้ selectors และ memoization
- **Error handling**: จัดการ error states ใน UI