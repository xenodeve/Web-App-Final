# 04-redux-toolkit - Redux Toolkit State Management

ตัวอย่างการใช้งาน Redux Toolkit สำหรับจัดการ State ในแอปพลิเคชัน React

## 📦 การติดตั้ง

```bash
npm install
npm start
```

## 🎯 สิ่งที่จะได้เรียนรู้

### 1. Redux Toolkit Basics
- **Store Configuration**: การตั้งค่า Redux store
- **Slice Creation**: การสร้าง slice ด้วย createSlice
- **Reducers**: การเขียน reducer functions
- **Actions**: การสร้าง action creators อัตโนมัติ

### 2. State Management Patterns
- **Counter Example**: ตัวอย่างพื้นฐาน increment/decrement
- **Todo Management**: การจัดการ Todo list ด้วย Redux
- **User Authentication**: การจัดการสถานะ login/logout
- **Shopping Cart**: ตระกร้าสินค้าและการคำนวณราคา

### 3. Advanced Redux Toolkit
- **Async Thunks**: การจัดการ asynchronous operations
- **RTK Query**: การจัดการ API calls และ caching
- **Middleware**: Redux middleware และการใช้งาน
- **DevTools**: การใช้งาน Redux DevTools

## 📁 โครงสร้างไฟล์

```
src/
├── store/
│   ├── index.js              # Store configuration
│   ├── counterSlice.js       # Counter state management
│   ├── todosSlice.js         # Todo state management
│   ├── authSlice.js          # Authentication state
│   └── cartSlice.js          # Shopping cart state
├── components/
│   ├── Counter.js            # Counter component
│   ├── TodoList.js           # Todo management
│   ├── AuthStatus.js         # Login/logout component
│   └── ShoppingCart.js       # Shopping cart component
├── pages/
│   ├── CounterPage.js        # Counter demonstration
│   ├── TodoPage.js           # Todo application
│   ├── AuthPage.js           # Authentication demo
│   └── CartPage.js           # Shopping cart demo
└── App.js                    # Main application
```

## 🚀 คุណสมบัติ

### Counter Example
- ✅ เพิ่ม/ลดตัวเลข
- ✅ Reset ค่า
- ✅ Set ค่าที่กำหนด
- ✅ แสดง history การเปลี่ยนแปลง

### Todo Management  
- ✅ เพิ่ม/ลบ/แก้ไข Todo
- ✅ Mark as completed
- ✅ Filter todos (all, active, completed)
- ✅ Clear completed todos
- ✅ Todo statistics

### Authentication
- ✅ Login/Logout simulation
- ✅ User profile management
- ✅ Protected routes concept
- ✅ Role-based access

### Shopping Cart
- ✅ Add/Remove products
- ✅ Update quantities
- ✅ Calculate totals
- ✅ Apply discounts
- ✅ Checkout process

## 💡 Redux Toolkit คือ?

Redux Toolkit (RTK) เป็น official toolset สำหรับ Redux ที่:

- **ลดความซับซ้อน**: เขียนโค้ดน้อยลง ได้ผลลัพธ์เดียวกัน
- **Best Practices**: รวม best practices ของ Redux
- **TypeScript**: รองรับ TypeScript out of the box
- **DevTools**: รวม Redux DevTools Extension
- **Immutability**: ใช้ Immer สำหรับ immutable updates

## 🔧 Core Concepts

### Store Configuration
```javascript
import { configureStore } from '@reduxjs/toolkit'
import counterSlice from './counterSlice'

export const store = configureStore({
  reducer: {
    counter: counterSlice,
  },
})
```

### Slice Creation
```javascript
import { createSlice } from '@reduxjs/toolkit'

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1
    },
    decrement: (state) => {
      state.value -= 1
    },
  },
})
```

### Component Usage
```javascript
import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement } from './counterSlice'

function Counter() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  return (
    <div>
      <span>{count}</span>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
    </div>
  )
}
```

## 📚 แหล่งอ้างอิง

- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [Redux Essentials Tutorial](https://redux.js.org/tutorials/essentials/part-1-overview-concepts)
- [React Redux Hooks](https://react-redux.js.org/api/hooks)

---

⭐ **หมายเหตุ**: ตัวอย่างนี้ครอบคลุมการใช้งาน Redux Toolkit ในสถานการณ์จริง เหมาะสำหรับการเรียนรู้และทำความเข้าใจแนวคิดของ state management แบบ centralized