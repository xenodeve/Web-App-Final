# React Props และ State TypeScript/TSX Examples with Comments

## 📁 โครงสร้าง React Application Architecture

```
react-typescript-app/
├── src/
│   ├── components/              # 🧩 Reusable UI Components
│   │   ├── ClassComponents/     # 📋 Class-based Components
│   │   │   └── UserProfile.tsx  # 👤 User profile with class syntax
│   │   ├── FunctionalComponents/ # 🎣 Hook-based Components  
│   │   │   ├── TodoApp.tsx      # ✅ Todo application with hooks
│   │   │   └── TodoItem.tsx     # 📝 Individual todo item
│   │   └── ProductComponents/   # 🛍️ E-commerce Components
│   │       ├── ProductCard.tsx  # 🏷️ Product display card
│   │       └── ShoppingCart.tsx # 🛒 Shopping cart system
│   ├── types/                   # 📋 TypeScript Type Definitions
│   │   ├── user.types.ts        # 👤 User-related types
│   │   ├── todo.types.ts        # ✅ Todo-related types
│   │   └── product.types.ts     # 🛍️ Product-related types
│   ├── interfaces/              # 🔗 Component Interfaces
│   │   └── component.interfaces.ts # 📐 Shared component props
│   └── utils/                   # 🛠️ Helper Functions
│       └── validation.utils.ts   # ✅ Form validation helpers
```

## 🗺️ React Component Communication Flow

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        🏠 Parent Component                              │
│                    (State Management Hub)                               │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  📊 State Management:                                                   │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐   │
│  │   useState()    │    │   useEffect()   │    │  Custom Hooks   │   │
│  │ (Local State)   │    │  (Side Effects) │    │ (Shared Logic)  │   │
│  └─────────────────┘    └─────────────────┘    └─────────────────┘   │
│                                                                         │
└─────────┬─────────────────┬─────────────────┬─────────────────┬─────────┘
          │                 │                 │                 │
          ▼                 ▼                 ▼                 ▼
┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐
│ 🧩 Child A      │ │ 🧩 Child B      │ │ 🧩 Child C      │ │ 🧩 Child D      │
│                 │ │                 │ │                 │ │                 │
│ Props ⬇️        │ │ Props ⬇️        │ │ Props ⬇️        │ │ Props ⬇️        │
│ • data         │ │ • config       │ │ • handlers     │ │ • validation   │
│ • functions    │ │ • theme        │ │ • state        │ │ • errors       │
│                 │ │                 │ │                 │ │                 │
│ Callbacks ⬆️    │ │ Callbacks ⬆️    │ │ Callbacks ⬆️    │ │ Callbacks ⬆️    │
│ • events       │ │ • changes      │ │ • updates      │ │ • submissions  │
│ • user input   │ │ • selections   │ │ • deletions    │ │ • validations  │
└─────────────────┘ └─────────────────┘ └─────────────────┘ └─────────────────┘
```

## 🔄 State & Props Data Flow Diagram

```
📱 User Interaction                🧠 Component Logic              💾 Data Storage
        │                               │                               │
        │ 1. Click/Input               │                               │
        ▼                               │                               │
┌─────────────────┐                   │                               │
│ 🎯 Event        │ 2. Handle Event   │                               │
│   Handler       │──────────────────►│                               │
└─────────────────┘                   │                               │
        │                               │                               │
        │ 3. Update State              │                               │
        ▼                               ▼                               │
┌─────────────────┐                ┌─────────────────┐                │
│ 📊 setState()   │                │ 🔄 Re-render    │                │
│   useState()    │◄───────────────│    Process      │                │
└─────────────────┘ 6. Trigger     └─────────────────┘                │
        │            Re-render              │                          │
        │                                   │ 4. Update Virtual DOM    │
        │ 5. State Updated                 ▼                          │
        ▼                          ┌─────────────────┐                │
┌─────────────────┐                │ 🎨 UI Update    │                │
│ 💡 New Props    │◄───────────────│    Rendering    │                │
│    Generated    │ 7. Pass Props  └─────────────────┘                │
└─────────────────┘                        │                          │
        │                                   │ 8. Persist Data          │
        │ 9. Props Flow Down               ▼                          │
        ▼                          ┌─────────────────┐                │
┌─────────────────┐                │ 🗄️ Local       │◄──────────────┤
│ 👶 Child        │                │    Storage      │ 10. Save State
│   Components    │                └─────────────────┘
└─────────────────┘
```

## ⚡ React Hooks Lifecycle Flow

```
🔄 Component Lifecycle with Hooks:

┌──────────────────────────────────────────────────────────────────────┐
│ 🏗️ Component Mount Phase                                             │
├──────────────────────────────────────────────────────────────────────┤
│ 1. useState() initialization    ← Initial state values              │
│ 2. useEffect() setup           ← Side effects, API calls            │
│ 3. Component first render      ← JSX returned to DOM               │
└──────────────────────────────────────────────────────────────────────┘
                               │
                               ▼
┌──────────────────────────────────────────────────────────────────────┐
│ 🔄 Component Update Phase                                            │
├──────────────────────────────────────────────────────────────────────┤
│ 4. Props/State change          ← New data received                  │
│ 5. useEffect() dependencies    ← Check dependency array             │
│ 6. Component re-render         ← Update UI with new data            │
│ 7. useEffect() cleanup        ← Clean up previous effects           │
│ 8. useEffect() execution      ← Run new effects                     │
└──────────────────────────────────────────────────────────────────────┘
                               │
                               ▼
┌──────────────────────────────────────────────────────────────────────┐
│ 🗑️ Component Unmount Phase                                           │
├──────────────────────────────────────────────────────────────────────┤
│ 9. useEffect() cleanup        ← Final cleanup (return function)     │
│ 10. Component destroyed       ← Removed from DOM                    │
└──────────────────────────────────────────────────────────────────────┘
```

## 🧩 TypeScript Type Definitions

```typescript
// types/user.types.ts
// กำหนด interface สำหรับข้อมูล User
export interface UserInfo {
  name: string;     // ชื่อผู้ใช้ (required)
  email: string;    // อีเมล (required)
  age: number;      // อายุ (required)
}

// กำหนด interface สำหรับ validation errors
export interface ValidationErrors {
  name?: string;    // error message สำหรับ name (optional)
  email?: string;   // error message สำหรับ email (optional)
  age?: string;     // error message สำหรับ age (optional)
}

// กำหนด theme types ที่อนุญาต
export type ThemeType = 'light' | 'dark' | 'colorful';
```

```typescript
// interfaces/component.interfaces.ts
// กำหนด Props interface สำหรับ UserProfile component
export interface UserProfileProps {
  initialName?: string;           // ชื่อเริ่มต้น (optional)
  initialEmail?: string;          // อีเมลเริ่มต้น (optional)
  initialAge?: number;            // อายุเริ่มต้น (optional)
  theme: ThemeType;              // ธีม UI (required)
  showAge: boolean;              // แสดงช่องอายุหรือไม่ (required)
  onSave?: (userInfo: UserInfo) => void; // callback เมื่อบันทึกข้อมูล (optional)
}

// กำหนด State interface สำหรับ UserProfile component
export interface UserProfileState {
  isEditing: boolean;             // สถานะการแก้ไข
  userInfo: UserInfo;            // ข้อมูลผู้ใช้
  errors: ValidationErrors;       // ข้อผิดพลาดในการ validate
}
```

## 1️⃣ Class Component Example (TypeScript)

```tsx
// components/ClassComponents/UserProfile.tsx
// นำเข้า React และ Component class จาก react
import React, { Component, ChangeEvent } from 'react';
// นำเข้า interfaces และ types ที่กำหนดไว้
import { UserProfileProps, UserProfileState } from '../../interfaces/component.interfaces';
import { UserInfo, ValidationErrors } from '../../types/user.types';

// กำหนด UserProfile เป็น Class Component พร้อม TypeScript types
class UserProfile extends Component<UserProfileProps, UserProfileState> {
  // Constructor สำหรับกำหนดค่าเริ่มต้นของ component
  constructor(props: UserProfileProps) {
    // เรียก constructor ของ parent class (Component)
    super(props);
    
    // กำหนดค่าเริ่มต้นของ state
    this.state = {
      isEditing: false,                    // เริ่มต้นในโหมดดู (ไม่ได้แก้ไข)
      userInfo: {
        name: this.props.initialName || '',      // ใช้ค่าจาก props หรือ string ว่าง
        email: this.props.initialEmail || '',    // ใช้ค่าจาก props หรือ string ว่าง
        age: this.props.initialAge || 0          // ใช้ค่าจาก props หรือ 0
      },
      errors: {}                           // เริ่มต้นไม่มี errors
    };
  }

  // Event handlers - ฟังก์ชันจัดการ events ต่างๆ
  
  // ฟังก์ชันสำหรับสลับโหมดการแก้ไข
  handleEditToggle = (): void => {
    // ใช้ functional update เพื่อสลับค่า isEditing
    this.setState((prevState: UserProfileState) => ({
      isEditing: !prevState.isEditing  // สลับระหว่าง true/false
    }));
  };

  // ฟังก์ชันจัดการการเปลี่ยนแปลงใน input fields
  handleInputChange = (event: ChangeEvent<HTMLInputElement>): void => {
    // Destructure name และ value จาก input element
    const { name, value } = event.target;
    
    // อัปเดต userInfo ใน state
    this.setState((prevState: UserProfileState) => ({
      userInfo: {
        ...prevState.userInfo,           // คงค่าเดิมของ fields อื่นๆ
        [name]: name === 'age' ? parseInt(value) || 0 : value // แปลง age เป็น number
      }
    }));
  };

  // ฟังก์ชันบันทึกข้อมูลหลังจาก validate แล้ว
  handleSave = (): void => {
    // ดึงข้อมูลปัจจุบันจาก state
    const { userInfo } = this.state;
    // ตรวจสอบความถูกต้องของข้อมูล
    const errors: ValidationErrors = this.validateForm(userInfo);
    
    // ถ้าไม่มี errors ให้บันทึกข้อมูล
    if (Object.keys(errors).length === 0) {
      // เรียก callback function จาก parent component
      if (this.props.onSave) {
        this.props.onSave(userInfo);  // ส่งข้อมูลกลับไปยัง parent
      }
      
      // รีเซ็ต state กลับไปเป็นโหมดดู
      this.setState({ 
        isEditing: false,   // ออกจากโหมดแก้ไข
        errors: {}          // ลบ errors
      });
    } else {
      // ถ้ามี errors ให้แสดง errors ใน state
      this.setState({ errors });
    }
  };

  // ฟังก์ชันตรวจสอบความถูกต้องของข้อมูล
  validateForm = (data: UserInfo): ValidationErrors => {
    // สร้าง object สำหรับเก็บ error messages
    const errors: ValidationErrors = {};
    
    // ตรวจสอบชื่อ - ต้องไม่เป็น string ว่าง
    if (!data.name.trim()) {
      errors.name = 'Name is required';
    }
    
    // ตรวจสอบอีเมล - ต้องมี @ symbol
    if (!data.email.includes('@')) {
      errors.email = 'Valid email is required';
    }
    
    // ตรวจสอบอายุ - ต้องอยู่ในช่วง 0-150
    if (data.age < 0 || data.age > 150) {
      errors.age = 'Age must be between 0-150';
    }
    
    // คืนค่า errors object
    return errors;
  };

  // Render method - ฟังก์ชันสำหรับสร้าง UI
  render(): JSX.Element {
    // Destructure ค่าจาก state และ props
    const { isEditing, userInfo, errors } = this.state;
    const { theme, showAge } = this.props;

    // คืนค่า JSX element ที่จะแสดงผล
    return (
      <div className={`user-profile ${theme}`}> {/* รวม CSS classes */}
        <h2>User Profile</h2>
        
        {/* Conditional rendering ตาม isEditing state */}
        {isEditing ? (
          // โหมดแก้ไขข้อมูล
          <div className="edit-form">
            {/* Input field สำหรับชื่อ */}
            <div>
              <label>Name:</label>
              <input
                type="text"
                name="name"                     // ชื่อ field สำหรับ handleInputChange
                value={userInfo.name}          // Controlled input - ค่ามาจาก state
                onChange={this.handleInputChange} // Event handler สำหรับการเปลี่ยนแปลง
              />
              {/* แสดง error message ถ้ามี */}
              {errors.name && <span className="error">{errors.name}</span>}
            </div>
            
            {/* Input field สำหรับอีเมล */}
            <div>
              <label>Email:</label>
              <input
                type="email"                   // ระบุชนิด email input
                name="email"                   // ชื่อ field
                value={userInfo.email}         // ค่าจาก state
                onChange={this.handleInputChange}
              />
              {errors.email && <span className="error">{errors.email}</span>}
            </div>
            
            {/* Conditional rendering - แสดง age field เฉพาะเมื่อ showAge เป็น true */}
            {showAge && (
              <div>
                <label>Age:</label>
                <input
                  type="number"               // ระบุชนิด number input
                  name="age"
                  value={userInfo.age}
                  onChange={this.handleInputChange}
                />
                {errors.age && <span className="error">{errors.age}</span>}
              </div>
            )}
            
            {/* Action buttons */}
            <button onClick={this.handleSave}>Save</button>         {/* บันทึกข้อมูล */}
            <button onClick={this.handleEditToggle}>Cancel</button>  {/* ยกเลิกการแก้ไข */}
          </div>
        ) : (
          // โหมดดูข้อมูล
          <div className="view-mode">
            <p><strong>Name:</strong> {userInfo.name}</p>
            <p><strong>Email:</strong> {userInfo.email}</p>
            {/* แสดงอายุเฉพาะเมื่อ showAge เป็น true */}
            {showAge && <p><strong>Age:</strong> {userInfo.age}</p>}
            
            {/* ปุ่มสำหรับเข้าสู่โหมดแก้ไข */}
            <button onClick={this.handleEditToggle}>Edit</button>
          </div>
        )}
      </div>
    );
  }
}

export default UserProfile;
```

```

## 🧪 Todo Application Types

```typescript
// types/todo.types.ts
// กำหนด interface สำหรับ Todo item
export interface Todo {
  id: number;           // รหัสเฉพาะของ todo
  text: string;         // ข้อความของ todo
  completed: boolean;   // สถานะการเสร็จสิ้น
  createdAt: string;    // วันเวลาที่สร้าง
}

// กำหนด union type สำหรับ filter options
export type FilterType = 'all' | 'completed' | 'pending';

// กำหนด Props interface สำหรับ TodoApp component
export interface TodoAppProps {
  initialTodos?: Todo[];    // รายการ todos เริ่มต้น (optional)
  maxTodos?: number;        // จำนวน todos สูงสุดที่อนุญาต (optional)
}

// กำหนด Props สำหรับ TodoItem component
export interface TodoItemProps {
  todo: Todo;                           // ข้อมูล todo (required)
  onToggle: (id: number) => void;       // Callback สำหรับสลับสถานะ
  onDelete: (id: number) => void;       // Callback สำหรับลบ todo
}
```

## 2️⃣ Functional Component with Hooks (TypeScript)

```tsx
// components/FunctionalComponents/TodoApp.tsx
// นำเข้า React และ hooks ที่จำเป็น
import React, { useState, useEffect, ChangeEvent, KeyboardEvent } from 'react';
// นำเข้า types และ interfaces
import { Todo, FilterType, TodoAppProps, TodoItemProps } from '../../types/todo.types';

// กำหนด TodoApp เป็น Functional Component พร้อม TypeScript
const TodoApp: React.FC<TodoAppProps> = ({ 
  initialTodos = [],   // ค่าเริ่มต้น - array ว่าง
  maxTodos = 10        // ค่าเริ่มต้น - 10 todos
}) => {
  // State hooks - จัดการ state ใน functional component
  
  // จัดการรายการ todos ทั้งหมด
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  // จัดการค่าที่ผู้ใช้พิมพ์ใน input field
  const [inputValue, setInputValue] = useState<string>('');
  // จัดการ filter ปัจจุบัน (all, completed, pending)
  const [filter, setFilter] = useState<FilterType>('all');
  // จัดการสถานะ loading
  const [loading, setLoading] = useState<boolean>(false);

  // Effect hooks - จัดการ side effects และ lifecycle
  useEffect(() => {
    // ทำงานเมื่อ component mount หรือ todos เปลี่ยนแปลง
    console.log('Component mounted or todos changed:', todos.length);
    
    // บันทึกลง localStorage เมื่อมีการเปลี่ยนแปลง
    if (todos.length > 0) {
      localStorage.setItem('todos', JSON.stringify(todos));
    }
    
    // Cleanup function - ทำงานก่อน effect ตัวถัดไปหรือ component unmount
    return () => {
      console.log('Cleanup before next effect or unmount');
    };
  }, [todos]); // Dependency array - รัน effect เมื่อ todos เปลี่ยนแปลง

  // Event handlers - ฟังก์ชันจัดการ events ต่างๆ
  
  // ฟังก์ชันจัดการการเปลี่ยนแปลงใน input field
  const handleInputChange = (event: ChangeEvent<HTMLInputElement>): void => {
    // อัปเดต state ด้วยค่าจาก input
    setInputValue(event.target.value);
  };

  // ฟังก์ชันเพิ่ม todo ใหม่
  const addTodo = (): void => {
    // ตรวจสอบว่ามีข้อความและไม่เกิน limit
    if (inputValue.trim() && todos.length < maxTodos) {
      // สร้าง todo object ใหม่
      const newTodo: Todo = {
        id: Date.now(),                      // ใช้ timestamp เป็น unique ID
        text: inputValue.trim(),             // ตัดช่วงว่างออก
        completed: false,                    // เริ่มต้นยังไม่เสร็จ
        createdAt: new Date().toLocaleString() // บันทึกวันเวลา
      };
      
      // อัปเดต todos โดยเพิ่ม todo ใหม่
      setTodos((prevTodos: Todo[]) => [...prevTodos, newTodo]);
      // ล้าง input field
      setInputValue('');
    }
  };

  // ฟังก์ชันสลับสถานะการเสร็จของ todo
  const toggleTodo = (id: number): void => {
    // ใช้ functional update เพื่ออัปเดต state อย่างปลอดภัย
    setTodos((prevTodos: Todo[]) =>
      prevTodos.map((todo: Todo) =>
        todo.id === id  // ถ้า ID ตรงกัน
          ? { ...todo, completed: !todo.completed } // สลับสถานะ completed
          : todo  // คง todo เดิม
      )
    );
  };

  // ฟังก์ชันลบ todo
  const deleteTodo = (id: number): void => {
    // กรอง todos โดยเอา todo ที่ไม่ตรงกับ ID ที่ต้องการลบ
    setTodos((prevTodos: Todo[]) => prevTodos.filter((todo: Todo) => todo.id !== id));
  };

  // ฟังก์ชันล้าง todos ที่เสร็จแล้วทั้งหมด
  const clearCompleted = (): void => {
    // เก็บเฉพาะ todos ที่ยังไม่เสร็จ
    setTodos((prevTodos: Todo[]) => prevTodos.filter((todo: Todo) => !todo.completed));
  };

  // Computed values - ค่าที่คำนวณจาก state ปัจจุบัน
  
  // กรอง todos ตาม filter ที่เลือก
  const filteredTodos: Todo[] = todos.filter((todo: Todo) => {
    if (filter === 'completed') return todo.completed;   // แสดงเฉพาะที่เสร็จแล้ว
    if (filter === 'pending') return !todo.completed;    // แสดงเฉพาะที่ยังไม่เสร็จ
    return true; // แสดงทั้งหมด (all)
  });

  // นับจำนวน todos ที่เสร็จแล้ว
  const completedCount: number = todos.filter((todo: Todo) => todo.completed).length;
  // คำนวณจำนวน todos ที่ยังไม่เสร็จ
  const pendingCount: number = todos.length - completedCount;

  // คืนค่า JSX element ที่จะแสดงผล
  return (
    <div className="todo-app">
      <h1>Todo Application</h1> {/* หัวเรื่องของแอป */}
      
      {/* Statistics - แสดงสถิติต่างๆ */}
      <div className="stats">
        <span>Total: {todos.length}</span>                {/* จำนวนทั้งหมด */}
        <span>Completed: {completedCount}</span>          {/* จำนวนที่เสร็จแล้ว */}
        <span>Pending: {pendingCount}</span>             {/* จำนวนที่ยังไม่เสร็จ */}
      </div>

      {/* Add Todo Form - ฟอร์มเพิ่ม todo ใหม่ */}
      <div className="add-todo">
        <input
          type="text"
          value={inputValue}                              // Controlled input - ค่ามาจาก state
          onChange={handleInputChange}                   // Event handler เมื่อพิมพ์
          placeholder="Enter new todo..."                 // ข้อความแนะนำ
          onKeyPress={(e: KeyboardEvent<HTMLInputElement>) => // จัดการการกด Enter
            e.key === 'Enter' && addTodo()}
        />
        <button 
          onClick={addTodo}                              // Event handler สำหรับคลิก
          disabled={!inputValue.trim() || todos.length >= maxTodos} // Disable เมื่อไม่มีข้อความหรือเกิน limit
        >
          Add Todo
        </button>
      </div>

      {/* Filter Buttons - ปุ่มกรองข้อมูล */}
      <div className="filters">
        <button 
          className={filter === 'all' ? 'active' : ''}   // Conditional CSS class
          onClick={() => setFilter('all')}              // อัปเดต filter state
        >
          All
        </button>
        <button 
          className={filter === 'pending' ? 'active' : ''}
          onClick={() => setFilter('pending')}
        >
          Pending ({pendingCount})                      {/* แสดงจำนวน */}
        </button>
        <button 
          className={filter === 'completed' ? 'active' : ''}
          onClick={() => setFilter('completed')}
        >
          Completed ({completedCount})                  {/* แสดงจำนวน */}
        </button>
      </div>

      {/* Todo List - รายการ todos */}
      <div className="todo-list">
        {/* Conditional rendering - ตรวจสอบว่ามี todos หรือไม่ */}
        {filteredTodos.length === 0 ? (
          <p>No todos found.</p>  {/* ข้อความเมื่อไม่มี todos */}
        ) : (
          // แสดงรายการ todos โดยใช้ map function
          filteredTodos.map((todo: Todo) => (
            <TodoItem
              key={todo.id}                            // Unique key สำหรับ React
              todo={todo}                              // ส่ง todo object เป็น props
              onToggle={toggleTodo}                   // ส่ง callback function
              onDelete={deleteTodo}                   // ส่ง callback function
            />
          ))
        )}
      </div>

      {/* Clear Completed Button - ปุ่มล้าง todos ที่เสร็จแล้ว */}
      {/* Conditional rendering - แสดงเฉพาะเมื่อมี completed todos */}
      {completedCount > 0 && (
        <button 
          className="clear-completed"
          onClick={clearCompleted}                    // Event handler สำหรับล้าง
        >
          Clear Completed ({completedCount})          {/* แสดงจำนวน */}
        </button>
      )}
    </div>
  );
};

// Child Component - คอมโพเนนต์ลูกสำหรับแสดง todo แต่ละรายการ
const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete }) => {
  // Local state สำหรับจัดการ hover effect
  const [isHovered, setIsHovered] = useState<boolean>(false);

  // คืนค่า JSX สำหรับ todo item แต่ละตัว
  return (
    <div 
      // Dynamic CSS classes ตามสถานะของ todo
      className={`todo-item ${todo.completed ? 'completed' : ''}`}
      // Mouse events สำหรับ hover effect
      onMouseEnter={() => setIsHovered(true)}   // เมื่อเมาส์เข้ามา
      onMouseLeave={() => setIsHovered(false)}  // เมื่อเมาส์ออกไป
    >
      {/* Checkbox สำหรับทำเครื่องหมายว่าเสร็จแล้ว */}
      <input
        type="checkbox"
        checked={todo.completed}                 // สถานะจาก todo object
        onChange={() => onToggle(todo.id)}       // เรียก callback จาก parent
      />
      
      {/* แสดงข้อความของ todo */}
      <span className="todo-text">{todo.text}</span>
      {/* แสดงวันเวลาที่สร้าง */}
      <span className="todo-date">{todo.createdAt}</span>
      
      {/* Conditional rendering - แสดงปุ่ม delete เฉพาะเมื่อ hover */}
      {isHovered && (
        <button 
          className="delete-btn"
          onClick={() => onDelete(todo.id)}      // เรียก callback จาก parent
        >
          Delete
        </button>
      )}
    </div>
  );
};

// Export components เพื่อใช้งานใน components อื่น
export default TodoApp;
export { TodoItem };
```

## 📚 สรุปแนวคิดสำคัญสำหรับสอบ Final

### 🎯 **Props (Properties) - ข้อมูลจาก Parent**
```typescript
// ✅ Props คือ read-only data ที่ส่งจาก parent ไป child
interface MyComponentProps {
  title: string;                    // ข้อมูลที่ต้องการ (required)
  count?: number;                   // ข้อมูลที่ไม่บังคับ (optional)
  onClick: (id: number) => void;    // Callback functions
}

// การรับ props ใน Functional Component
const MyComponent: React.FC<MyComponentProps> = ({ title, count = 0, onClick }) => {
  return (
    <div>
      <h1>{title}</h1>                    {/* ใช้ props data */}
      <button onClick={() => onClick(1)}> {/* เรียก callback */}
        Count: {count}
      </button>
    </div>
  );
};
```

### 🔄 **State - ข้อมูลภายใน Component**
```typescript
// ✅ State คือ mutable data ที่จัดการภายใน component
const CounterComponent: React.FC = () => {
  // useState Hook สำหรับ Functional Components
  const [count, setCount] = useState<number>(0);        // Number state
  const [isVisible, setIsVisible] = useState<boolean>(true); // Boolean state
  const [user, setUser] = useState<User | null>(null);  // Object state

  // Event handlers
  const increment = () => setCount(prev => prev + 1);   // อัปเดต state
  const toggle = () => setIsVisible(prev => !prev);     // สลับ boolean

  return (
    <div>
      {isVisible && <p>Count: {count}</p>}  {/* Conditional rendering */}
      <button onClick={increment}>+</button>
      <button onClick={toggle}>Toggle</button>
    </div>
  );
};
```

### 🔗 **การสื่อสารระหว่าง Components**
```typescript
// 📥 Parent → Child: ผ่าน Props
// 📤 Child → Parent: ผ่าน Callback Functions
// 🔄 Sibling: ผ่าน Parent (Lift State Up)

// Parent Component
const ParentComponent: React.FC = () => {
  const [data, setData] = useState<string>('Hello');

  // Callback function สำหรับรับข้อมูลจาก child
  const handleChildData = (newData: string) => {
    setData(newData);  // อัปเดต state ใน parent
  };

  return (
    <div>
      {/* ส่ง props และ callback ไป child */}
      <ChildComponent 
        message={data}              // Props: Parent → Child
        onDataChange={handleChildData} // Callback: Child → Parent
      />
    </div>
  );
};

// Child Component
interface ChildProps {
  message: string;
  onDataChange: (data: string) => void;
}

const ChildComponent: React.FC<ChildProps> = ({ message, onDataChange }) => {
  const handleClick = () => {
    // ส่งข้อมูลกลับไป parent ผ่าน callback
    onDataChange('Updated from child!');
  };

  return (
    <div>
      <p>{message}</p>  {/* แสดง props จาก parent */}
      <button onClick={handleClick}>Update Parent</button>
    </div>
  );
};
```

### ⚡ **React Hooks (สำคัญสำหรับสอบ!)**
```typescript
// 1. useState - จัดการ state
const [state, setState] = useState<Type>(initialValue);

// 2. useEffect - จัดการ side effects
useEffect(() => {
  // Side effect code (API calls, subscriptions, etc.)
  
  return () => {
    // Cleanup function (ทำงานเมื่อ component unmount)
  };
}, [dependencies]); // Dependency array

// 3. useCallback - จัดการ function memoization
const memoizedCallback = useCallback(
  (param: string) => {
    // Function logic
  },
  [dependencies] // Re-create เฉพาะเมื่อ dependencies เปลี่ยน
);

// 4. useMemo - จัดการ value memoization
const memoizedValue = useMemo(() => {
  return expensiveCalculation(a, b);
}, [a, b]); // คำนวณใหม่เฉพาะเมื่อ a หรือ b เปลี่ยน
```

### 🎨 **Conditional Rendering Patterns**
```typescript
// 1. Ternary Operator
{condition ? <ComponentA /> : <ComponentB />}

// 2. Logical AND
{condition && <Component />}

// 3. Logical OR (Fallback)
{value || 'Default Value'}

// 4. Switch-like pattern
{(() => {
  switch(status) {
    case 'loading': return <LoadingSpinner />;
    case 'error': return <ErrorMessage />;
    case 'success': return <SuccessContent />;
    default: return <DefaultContent />;
  }
})()}
```

### 📋 **Event Handling Patterns**
```typescript
// 1. Simple event handler
const handleClick = () => {
  console.log('Button clicked!');
};

// 2. Event handler with parameters
const handleClickWithParam = (id: number) => {
  console.log(`Item ${id} clicked`);
};

// 3. Form event handlers
const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
  const { name, value } = event.target;
  setFormData(prev => ({ ...prev, [name]: value }));
};

// 4. Keyboard event handlers
const handleKeyPress = (event: KeyboardEvent<HTMLInputElement>) => {
  if (event.key === 'Enter') {
    handleSubmit();
  }
};
```

### 🚀 **Performance Optimization**
```typescript
// 1. React.memo - ป้องกัน unnecessary re-renders
const OptimizedComponent = React.memo<Props>(({ data }) => {
  return <div>{data.name}</div>;
});

// 2. useCallback - ป้องกัน function recreation
const MemoizedFunction = useCallback((id: number) => {
  // Function logic
}, [dependency]);

// 3. useMemo - ป้องกัน expensive calculations
const computedValue = useMemo(() => {
  return heavyCalculation(data);
}, [data]);
```

### 🔧 **TypeScript Best Practices**
```typescript
// 1. Interface สำหรับ Props
interface ComponentProps {
  required: string;          // Required prop
  optional?: number;         // Optional prop
  callback: () => void;      // Function prop
  children: React.ReactNode; // Children prop
}

// 2. Generic Types
interface ListProps<T> {
  items: T[];                        // Generic array
  renderItem: (item: T) => JSX.Element; // Generic function
}

// 3. Union Types
type Status = 'loading' | 'success' | 'error';
type Theme = 'light' | 'dark';

// 4. Type Guards
const isUser = (obj: any): obj is User => {
  return obj && typeof obj.name === 'string';
};
```

## 📝 **สรุปจุดสำคัญสำหรับสอบ Final**

### ✅ **ต้องจำ:**
- **Props** = Read-only data จาก parent → child
- **State** = Mutable data ภายใน component
- **useState()** = Hook สำหรับจัดการ state
- **useEffect()** = Hook สำหรับ side effects
- **Event Handling** = การจัดการ user interactions
- **Conditional Rendering** = การแสดงผลตามเงื่อนไข
- **Component Communication** = การส่งข้อมูลระหว่าง components

### ⚠️ **ข้อผิดพลาดที่พบบ่อย:**
- แก้ไข props โดยตรง (props are immutable!)
- ลืมใส่ dependency array ใน useEffect
- ไม่ใส่ key prop ใน list rendering
- แก้ไข state โดยตรงแทนที่จะใช้ setState
- ลืม cleanup ใน useEffect (memory leaks)

### 🎯 **เทคนิคสำหรับสอบ:**
- อ่านโจทย์ให้ดี - ดูว่าต้องการ Class หรือ Functional Component
- ระบุ TypeScript types ให้ครบถ้วน
- ใส่ comments อธิบายการทำงานของโค้ด
- ใช้ destructuring สำหรับ props และ state
- จัดการ error handling และ validation

```jsx
// PropsTypesExample.jsx
import React from 'react';
import PropTypes from 'prop-types';

const ProductCard = ({ 
  product, 
  onAddToCart, 
  showPrice, 
  currency, 
  discount,
  theme 
}) => {
  const finalPrice = discount > 0 
    ? product.price * (1 - discount / 100) 
    : product.price;

  return (
    <div className={`product-card ${theme}`}>
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      
      {showPrice && (
        <div className="price-section">
          {discount > 0 && (
            <span className="original-price">
              {currency}{product.price}
            </span>
          )}
          <span className="final-price">
            {currency}{finalPrice.toFixed(2)}
          </span>
          {discount > 0 && (
            <span className="discount">-{discount}%</span>
          )}
        </div>
      )}
      
      <button 
        onClick={() => onAddToCart(product)}
        className="add-to-cart-btn"
      >
        Add to Cart
      </button>
    </div>
  );
};

// PropTypes definition
ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    description: PropTypes.string,
    image: PropTypes.string.isRequired,
  }).isRequired,
  onAddToCart: PropTypes.func.isRequired,
  showPrice: PropTypes.bool,
  currency: PropTypes.string,
  discount: PropTypes.number,
  theme: PropTypes.oneOf(['light', 'dark', 'colorful']),
};

// Default props
ProductCard.defaultProps = {
  showPrice: true,
  currency: '$',
  discount: 0,
  theme: 'light',
};

export default ProductCard;
```

## 4. Parent-Child Communication

```jsx
// ParentChildCommunication.jsx
import React, { useState } from 'react';

// Parent Component
const ShoppingCart = () => {
  const [items, setItems] = useState([]);
  const [budget, setBudget] = useState(1000);
  
  // Callback functions for child components
  const addItem = (item) => {
    const newItem = {
      ...item,
      id: Date.now(),
      quantity: 1
    };
    setItems(prevItems => [...prevItems, newItem]);
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    
    setItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const removeItem = (id) => {
    setItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const totalAmount = items.reduce((sum, item) => 
    sum + (item.price * item.quantity), 0
  );

  const remainingBudget = budget - totalAmount;

  return (
    <div className="shopping-cart">
      <h1>Shopping Cart</h1>
      
      <BudgetDisplay 
        budget={budget}
        totalAmount={totalAmount}
        remainingBudget={remainingBudget}
        onBudgetChange={setBudget}
      />
      
      <ProductList 
        onAddToCart={addItem}
        budget={remainingBudget}
      />
      
      <CartItems 
        items={items}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
      />
      
      <CartSummary 
        totalAmount={totalAmount}
        itemCount={items.length}
      />
    </div>
  );
};

// Child Components
const BudgetDisplay = ({ budget, totalAmount, remainingBudget, onBudgetChange }) => {
  return (
    <div className="budget-display">
      <div>
        <label>Budget: </label>
        <input 
          type="number" 
          value={budget} 
          onChange={(e) => onBudgetChange(Number(e.target.value))}
        />
      </div>
      <div>Spent: ${totalAmount.toFixed(2)}</div>
      <div className={remainingBudget < 0 ? 'over-budget' : ''}>
        Remaining: ${remainingBudget.toFixed(2)}
      </div>
    </div>
  );
};

const ProductList = ({ onAddToCart, budget }) => {
  const products = [
    { name: 'Laptop', price: 800, category: 'Electronics' },
    { name: 'Mouse', price: 25, category: 'Electronics' },
    { name: 'Book', price: 15, category: 'Education' },
    { name: 'Coffee', price: 5, category: 'Food' },
  ];

  return (
    <div className="product-list">
      <h3>Available Products</h3>
      {products.map((product, index) => (
        <div key={index} className="product-item">
          <span>{product.name} - ${product.price}</span>
          <button 
            onClick={() => onAddToCart(product)}
            disabled={budget < product.price}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

const CartItems = ({ items, onUpdateQuantity, onRemoveItem }) => {
  if (items.length === 0) {
    return <div className="empty-cart">Cart is empty</div>;
  }

  return (
    <div className="cart-items">
      <h3>Cart Items</h3>
      {items.map(item => (
        <div key={item.id} className="cart-item">
          <span>{item.name}</span>
          <span>${item.price}</span>
          <div className="quantity-controls">
            <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}>
              -
            </button>
            <span>{item.quantity}</span>
            <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>
              +
            </button>
          </div>
          <span>${(item.price * item.quantity).toFixed(2)}</span>
          <button onClick={() => onRemoveItem(item.id)}>Remove</button>
        </div>
      ))}
    </div>
  );
};

const CartSummary = ({ totalAmount, itemCount }) => {
  return (
    <div className="cart-summary">
      <h3>Order Summary</h3>
      <div>Items: {itemCount}</div>
      <div>Total: ${totalAmount.toFixed(2)}</div>
      <button disabled={itemCount === 0}>Checkout</button>
    </div>
  );
};

export default ShoppingCart;
```

## สรุปแนวคิดสำคัญ

### Props (Properties)
- ข้อมูลที่ส่งจาก parent ไป child component
- เป็น **read-only** (ไม่สามารถแก้ไขใน child component)
- ใช้สำหรับ configuration และข้อมูลที่ต้องแชร์

### State
- ข้อมูลภายใน component ที่สามารถเปลี่ยนแปลงได้
- เมื่อ state เปลี่ยน React จะ re-render component
- ใช้ `setState()` (Class) หรือ `useState()` (Functional)

### การสื่อสารระหว่าง Components
- **Parent → Child**: ผ่าน Props
- **Child → Parent**: ผ่าน Callback functions
- **Sibling Components**: ผ่าน Parent component (lift state up)