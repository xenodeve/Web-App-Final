# React Redux Toolkit Examples

## แผนผังการทำงาน Redux

```
UI Components
      ↓ dispatch(action)
   Actions
      ↓
   Reducers (Redux Toolkit Slices)
      ↓
   Store (State)
      ↓ useSelector
UI Components (Re-render)
```

## โครงสร้างโปรเจ็กต์

```
src/
├── store/
│   ├── index.js              # Configure store
│   └── slices/
│       ├── counterSlice.js   # Counter feature
│       ├── todoSlice.js      # Todo feature
│       └── userSlice.js      # User authentication
├── components/
│   ├── Counter.jsx
│   ├── TodoList.jsx
│   └── UserProfile.jsx
└── App.js
```

## 1. Store Configuration (store/index.js)

```javascript
import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './slices/counterSlice';
import todoReducer from './slices/todoSlice';
import userReducer from './slices/userSlice';

// Configure Redux store
export const store = configureStore({
  reducer: {
    counter: counterReducer,
    todos: todoReducer,
    user: userReducer,
  },
  // Middleware is automatically configured by Redux Toolkit
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

// TypeScript types (optional but recommended)
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

## 2. Counter Slice (store/slices/counterSlice.js)

```javascript
import { createSlice } from '@reduxjs/toolkit';

// Initial state
const initialState = {
  value: 0,
  step: 1,
  history: [],
};

// Create slice with reducers and actions
const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    // Simple action
    increment: (state) => {
      state.value += state.step;
      state.history.push({ action: 'increment', timestamp: Date.now() });
    },
    
    decrement: (state) => {
      state.value -= state.step;
      state.history.push({ action: 'decrement', timestamp: Date.now() });
    },
    
    // Action with payload
    incrementByAmount: (state, action) => {
      state.value += action.payload;
      state.history.push({ 
        action: `increment by ${action.payload}`, 
        timestamp: Date.now() 
      });
    },
    
    // Set specific value
    setValue: (state, action) => {
      state.value = action.payload;
      state.history.push({ 
        action: `set to ${action.payload}`, 
        timestamp: Date.now() 
      });
    },
    
    // Change step size
    setStep: (state, action) => {
      state.step = action.payload;
    },
    
    // Reset counter
    reset: (state) => {
      state.value = 0;
      state.step = 1;
      state.history = [];
    },
    
    // Clear history
    clearHistory: (state) => {
      state.history = [];
    },
  },
});

// Export actions
export const { 
  increment, 
  decrement, 
  incrementByAmount, 
  setValue, 
  setStep, 
  reset, 
  clearHistory 
} = counterSlice.actions;

// Export selectors
export const selectCount = (state) => state.counter.value;
export const selectStep = (state) => state.counter.step;
export const selectHistory = (state) => state.counter.history;

// Export reducer
export default counterSlice.reducer;
```

## 3. Todo Slice with Async Actions (store/slices/todoSlice.js)

```javascript
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for fetching todos
export const fetchTodos = createAsyncThunk(
  'todos/fetchTodos',
  async (userId, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/todos/${userId}`);
      if (!response.ok) {
        throw new Error('Failed to fetch todos');
      }
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Async thunk for adding todo
export const addTodoAsync = createAsyncThunk(
  'todos/addTodo',
  async (todoData, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(todoData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to add todo');
      }
      
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Initial state
const initialState = {
  items: [],
  filter: 'all', // all, completed, pending
  loading: false,
  error: null,
  lastUpdated: null,
};

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    // Synchronous actions
    addTodo: (state, action) => {
      const newTodo = {
        id: Date.now(),
        text: action.payload.text,
        completed: false,
        createdAt: new Date().toISOString(),
        priority: action.payload.priority || 'medium',
      };
      state.items.push(newTodo);
      state.lastUpdated = new Date().toISOString();
    },
    
    toggleTodo: (state, action) => {
      const todo = state.items.find(item => item.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
        todo.updatedAt = new Date().toISOString();
        state.lastUpdated = new Date().toISOString();
      }
    },
    
    deleteTodo: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      state.lastUpdated = new Date().toISOString();
    },
    
    updateTodo: (state, action) => {
      const { id, updates } = action.payload;
      const todo = state.items.find(item => item.id === id);
      if (todo) {
        Object.assign(todo, updates);
        todo.updatedAt = new Date().toISOString();
        state.lastUpdated = new Date().toISOString();
      }
    },
    
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    
    clearCompleted: (state) => {
      state.items = state.items.filter(item => !item.completed);
      state.lastUpdated = new Date().toISOString();
    },
    
    reorderTodos: (state, action) => {
      const { startIndex, endIndex } = action.payload;
      const [removed] = state.items.splice(startIndex, 1);
      state.items.splice(endIndex, 0, removed);
      state.lastUpdated = new Date().toISOString();
    },
  },
  
  // Handle async actions
  extraReducers: (builder) => {
    builder
      // Fetch todos
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Add todo async
      .addCase(addTodoAsync.pending, (state) => {
        state.loading = true;
      })
      .addCase(addTodoAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(addTodoAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

// Export actions
export const { 
  addTodo, 
  toggleTodo, 
  deleteTodo, 
  updateTodo, 
  setFilter, 
  clearCompleted, 
  reorderTodos 
} = todoSlice.actions;

// Selectors
export const selectAllTodos = (state) => state.todos.items;
export const selectTodosByFilter = (state) => {
  const { items, filter } = state.todos;
  switch (filter) {
    case 'completed':
      return items.filter(todo => todo.completed);
    case 'pending':
      return items.filter(todo => !todo.completed);
    default:
      return items;
  }
};

export const selectTodosStats = (state) => {
  const items = state.todos.items;
  return {
    total: items.length,
    completed: items.filter(todo => todo.completed).length,
    pending: items.filter(todo => !todo.completed).length,
  };
};

export const selectTodosLoading = (state) => state.todos.loading;
export const selectTodosError = (state) => state.todos.error;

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

## สรุปแนวคิด Redux Toolkit

### ข้อดีของ Redux Toolkit
- **ลดโค้ด boilerplate** จาก Redux แบบดั้งเดิม
- **Immer integration** ทำให้เขียน immutable updates ได้ง่าย
- **Built-in middleware** สำหรับ async actions
- **DevTools** integration อัตโนมัติ

### แนวคิดสำคัญ
- **Store**: จุดเก็บ state กลางของแอปพลิเคชัน
- **Slice**: รวม actions และ reducers ไว้ในที่เดียว
- **Actions**: การกระทำที่จะเปลี่ยน state
- **Selectors**: function สำหรับดึงข้อมูลจาก state
- **useSelector**: Hook สำหรับอ่าน state
- **useDispatch**: Hook สำหรับส่ง actions