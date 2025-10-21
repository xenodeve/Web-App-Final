import { createSlice, nanoid } from '@reduxjs/toolkit';

// Initial state for todos
const initialState = {
  items: [
    {
      id: '1',
      text: 'เรียน Redux Toolkit',
      completed: false,
      priority: 'high',
      category: 'การเรียน',
      createdAt: Date.now() - 86400000, // 1 day ago
      updatedAt: Date.now() - 86400000
    },
    {
      id: '2', 
      text: 'ทำโปรเจค React',
      completed: true,
      priority: 'medium',
      category: 'งาน',
      createdAt: Date.now() - 172800000, // 2 days ago
      updatedAt: Date.now() - 3600000 // 1 hour ago
    },
    {
      id: '3',
      text: 'อ่านหนังสือ JavaScript',
      completed: false,
      priority: 'low',
      category: 'การเรียน',
      createdAt: Date.now() - 259200000, // 3 days ago
      updatedAt: Date.now() - 259200000
    }
  ],
  filter: 'all', // 'all', 'active', 'completed'
  sortBy: 'createdAt', // 'createdAt', 'priority', 'category', 'text'
  sortOrder: 'desc', // 'asc', 'desc'
  searchTerm: '',
  selectedCategory: 'all',
  categories: ['การเรียน', 'งาน', 'ส่วนตัว', 'ช้อปปิ้ง', 'กีฬา'],
  stats: {
    total: 3,
    completed: 1,
    pending: 2,
    highPriority: 1,
    mediumPriority: 1,
    lowPriority: 1
  }
};

// Create todos slice
const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    // Add new todo
    addTodo: {
      reducer: (state, action) => {
        state.items.push(action.payload);
        // Update stats
        state.stats.total += 1;
        state.stats.pending += 1;
        if (action.payload.priority === 'high') state.stats.highPriority += 1;
        else if (action.payload.priority === 'medium') state.stats.mediumPriority += 1;
        else state.stats.lowPriority += 1;
      },
      prepare: (text, priority = 'medium', category = 'ส่วนตัว') => ({
        payload: {
          id: nanoid(),
          text,
          completed: false,
          priority,
          category,
          createdAt: Date.now(),
          updatedAt: Date.now()
        }
      })
    },

    // Remove todo by id
    removeTodo: (state, action) => {
      const todoIndex = state.items.findIndex(todo => todo.id === action.payload);
      if (todoIndex !== -1) {
        const todo = state.items[todoIndex];
        state.items.splice(todoIndex, 1);
        
        // Update stats
        state.stats.total -= 1;
        if (todo.completed) {
          state.stats.completed -= 1;
        } else {
          state.stats.pending -= 1;
        }
        if (todo.priority === 'high') state.stats.highPriority -= 1;
        else if (todo.priority === 'medium') state.stats.mediumPriority -= 1;
        else state.stats.lowPriority -= 1;
      }
    },

    // Toggle todo completion
    toggleTodo: (state, action) => {
      const todo = state.items.find(todo => todo.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
        todo.updatedAt = Date.now();
        
        // Update stats
        if (todo.completed) {
          state.stats.completed += 1;
          state.stats.pending -= 1;
        } else {
          state.stats.completed -= 1;
          state.stats.pending += 1;
        }
      }
    },

    // Edit todo text
    editTodo: (state, action) => {
      const { id, text } = action.payload;
      const todo = state.items.find(todo => todo.id === id);
      if (todo) {
        todo.text = text;
        todo.updatedAt = Date.now();
      }
    },

    // Update todo priority
    updateTodoPriority: (state, action) => {
      const { id, priority } = action.payload;
      const todo = state.items.find(todo => todo.id === id);
      if (todo) {
        // Update stats for old priority
        if (todo.priority === 'high') state.stats.highPriority -= 1;
        else if (todo.priority === 'medium') state.stats.mediumPriority -= 1;
        else state.stats.lowPriority -= 1;

        // Update todo
        todo.priority = priority;
        todo.updatedAt = Date.now();

        // Update stats for new priority
        if (priority === 'high') state.stats.highPriority += 1;
        else if (priority === 'medium') state.stats.mediumPriority += 1;
        else state.stats.lowPriority += 1;
      }
    },

    // Update todo category
    updateTodoCategory: (state, action) => {
      const { id, category } = action.payload;
      const todo = state.items.find(todo => todo.id === id);
      if (todo) {
        todo.category = category;
        todo.updatedAt = Date.now();
      }
    },

    // Set filter ('all', 'active', 'completed')
    setFilter: (state, action) => {
      state.filter = action.payload;
    },

    // Set sort criteria
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },

    // Toggle sort order
    toggleSortOrder: (state) => {
      state.sortOrder = state.sortOrder === 'asc' ? 'desc' : 'asc';
    },

    // Set search term
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },

    // Set selected category filter
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },

    // Add new category
    addCategory: (state, action) => {
      if (!state.categories.includes(action.payload)) {
        state.categories.push(action.payload);
      }
    },

    // Remove category
    removeCategory: (state, action) => {
      const categoryIndex = state.categories.indexOf(action.payload);
      if (categoryIndex !== -1) {
        state.categories.splice(categoryIndex, 1);
        // Update todos with removed category to default
        state.items.forEach(todo => {
          if (todo.category === action.payload) {
            todo.category = 'ส่วนตัว';
            todo.updatedAt = Date.now();
          }
        });
      }
    },

    // Mark all as completed
    markAllCompleted: (state) => {
      state.items.forEach(todo => {
        if (!todo.completed) {
          todo.completed = true;
          todo.updatedAt = Date.now();
        }
      });
      // Update stats
      state.stats.completed = state.stats.total;
      state.stats.pending = 0;
    },

    // Clear completed todos
    clearCompleted: (state) => {
      const completedCount = state.items.filter(todo => todo.completed).length;
      state.items = state.items.filter(todo => !todo.completed);
      
      // Update stats
      state.stats.total -= completedCount;
      state.stats.completed = 0;
    },

    // Clear all todos
    clearAllTodos: (state) => {
      state.items = [];
      state.stats = {
        total: 0,
        completed: 0,
        pending: 0,
        highPriority: 0,
        mediumPriority: 0,
        lowPriority: 0
      };
    },

    // Bulk operations
    bulkToggle: (state, action) => {
      const ids = action.payload;
      ids.forEach(id => {
        const todo = state.items.find(todo => todo.id === id);
        if (todo) {
          todo.completed = !todo.completed;
          todo.updatedAt = Date.now();
        }
      });
      // Recalculate stats
      const completed = state.items.filter(todo => todo.completed).length;
      state.stats.completed = completed;
      state.stats.pending = state.stats.total - completed;
    },

    bulkDelete: (state, action) => {
      const ids = action.payload;
      ids.forEach(id => {
        const todoIndex = state.items.findIndex(todo => todo.id === id);
        if (todoIndex !== -1) {
          state.items.splice(todoIndex, 1);
        }
      });
      // Recalculate all stats
      const todos = state.items;
      state.stats = {
        total: todos.length,
        completed: todos.filter(todo => todo.completed).length,
        pending: todos.filter(todo => !todo.completed).length,
        highPriority: todos.filter(todo => todo.priority === 'high').length,
        mediumPriority: todos.filter(todo => todo.priority === 'medium').length,
        lowPriority: todos.filter(todo => todo.priority === 'low').length
      };
    }
  }
});

// Export actions
export const {
  addTodo,
  removeTodo,
  toggleTodo,
  editTodo,
  updateTodoPriority,
  updateTodoCategory,
  setFilter,
  setSortBy,
  toggleSortOrder,
  setSearchTerm,
  setSelectedCategory,
  addCategory,
  removeCategory,
  markAllCompleted,
  clearCompleted,
  clearAllTodos,
  bulkToggle,
  bulkDelete
} = todosSlice.actions;

// Selectors
export const selectAllTodos = (state) => state.todos.items;
export const selectTodosFilter = (state) => state.todos.filter;
export const selectTodosSearchTerm = (state) => state.todos.searchTerm;
export const selectTodosCategory = (state) => state.todos.selectedCategory;
export const selectTodosStats = (state) => state.todos.stats;
export const selectTodosCategories = (state) => state.todos.categories;
export const selectTodosSortBy = (state) => state.todos.sortBy;
export const selectTodosSortOrder = (state) => state.todos.sortOrder;

// Complex selectors
export const selectFilteredTodos = (state) => {
  let filteredTodos = state.todos.items;

  // Filter by completion status
  if (state.todos.filter === 'active') {
    filteredTodos = filteredTodos.filter(todo => !todo.completed);
  } else if (state.todos.filter === 'completed') {
    filteredTodos = filteredTodos.filter(todo => todo.completed);
  }

  // Filter by search term
  if (state.todos.searchTerm) {
    filteredTodos = filteredTodos.filter(todo =>
      todo.text.toLowerCase().includes(state.todos.searchTerm.toLowerCase())
    );
  }

  // Filter by category
  if (state.todos.selectedCategory !== 'all') {
    filteredTodos = filteredTodos.filter(todo => 
      todo.category === state.todos.selectedCategory
    );
  }

  // Sort todos
  filteredTodos.sort((a, b) => {
    const { sortBy, sortOrder } = state.todos;
    let comparison = 0;

    switch (sortBy) {
      case 'text':
        comparison = a.text.localeCompare(b.text);
        break;
      case 'priority':
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
        break;
      case 'category':
        comparison = a.category.localeCompare(b.category);
        break;
      case 'createdAt':
      default:
        comparison = a.createdAt - b.createdAt;
        break;
    }

    return sortOrder === 'asc' ? comparison : -comparison;
  });

  return filteredTodos;
};

// Export reducer
export default todosSlice.reducer;