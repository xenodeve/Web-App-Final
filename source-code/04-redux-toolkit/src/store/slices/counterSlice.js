import { createSlice } from '@reduxjs/toolkit';

// Define initial state
const initialState = {
  value: 0,
  history: [], // Keep track of all changes
  step: 1,     // Current step size
  isLoading: false,
  stats: {
    increments: 0,
    decrements: 0,
    resets: 0,
    totalOperations: 0
  }
};

// Create counter slice with reducers
const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    // Basic increment action
    increment: (state) => {
      state.value += state.step;
      state.history.push({
        action: 'increment',
        value: state.value,
        timestamp: Date.now(),
        step: state.step
      });
      state.stats.increments += 1;
      state.stats.totalOperations += 1;
    },

    // Basic decrement action
    decrement: (state) => {
      state.value -= state.step;
      state.history.push({
        action: 'decrement',
        value: state.value,
        timestamp: Date.now(),
        step: state.step
      });
      state.stats.decrements += 1;
      state.stats.totalOperations += 1;
    },

    // Increment by specific amount
    incrementByAmount: (state, action) => {
      const amount = action.payload;
      state.value += amount;
      state.history.push({
        action: 'incrementByAmount',
        value: state.value,
        timestamp: Date.now(),
        amount
      });
      state.stats.totalOperations += 1;
    },

    // Decrement by specific amount
    decrementByAmount: (state, action) => {
      const amount = action.payload;
      state.value -= amount;
      state.history.push({
        action: 'decrementByAmount',
        value: state.value,
        timestamp: Date.now(),
        amount
      });
      state.stats.totalOperations += 1;
    },

    // Set specific value
    setValue: (state, action) => {
      const oldValue = state.value;
      state.value = action.payload;
      state.history.push({
        action: 'setValue',
        value: state.value,
        timestamp: Date.now(),
        oldValue
      });
      state.stats.totalOperations += 1;
    },

    // Set step size for increment/decrement
    setStep: (state, action) => {
      state.step = action.payload;
      state.history.push({
        action: 'setStep',
        value: state.value,
        timestamp: Date.now(),
        newStep: action.payload
      });
    },

    // Reset counter to 0
    reset: (state) => {
      const oldValue = state.value;
      state.value = 0;
      state.history.push({
        action: 'reset',
        value: state.value,
        timestamp: Date.now(),
        oldValue
      });
      state.stats.resets += 1;
      state.stats.totalOperations += 1;
    },

    // Clear history
    clearHistory: (state) => {
      state.history = [];
    },

    // Reset all stats
    resetStats: (state) => {
      state.stats = {
        increments: 0,
        decrements: 0,
        resets: 0,
        totalOperations: 0
      };
    },

    // Toggle loading state (for async operations demo)
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },

    // Multiply counter value
    multiply: (state, action) => {
      const multiplier = action.payload;
      const oldValue = state.value;
      state.value *= multiplier;
      state.history.push({
        action: 'multiply',
        value: state.value,
        timestamp: Date.now(),
        multiplier,
        oldValue
      });
      state.stats.totalOperations += 1;
    },

    // Divide counter value
    divide: (state, action) => {
      const divisor = action.payload;
      if (divisor !== 0) {
        const oldValue = state.value;
        state.value = Math.floor(state.value / divisor);
        state.history.push({
          action: 'divide',
          value: state.value,
          timestamp: Date.now(),
          divisor,
          oldValue
        });
        state.stats.totalOperations += 1;
      }
    },

    // Square the counter value
    square: (state) => {
      const oldValue = state.value;
      state.value = state.value * state.value;
      state.history.push({
        action: 'square',
        value: state.value,
        timestamp: Date.now(),
        oldValue
      });
      state.stats.totalOperations += 1;
    },

    // Square root (positive only)
    squareRoot: (state) => {
      if (state.value >= 0) {
        const oldValue = state.value;
        state.value = Math.floor(Math.sqrt(state.value));
        state.history.push({
          action: 'squareRoot',
          value: state.value,
          timestamp: Date.now(),
          oldValue
        });
        state.stats.totalOperations += 1;
      }
    }
  }
});

// Export actions
export const {
  increment,
  decrement,
  incrementByAmount,
  decrementByAmount,
  setValue,
  setStep,
  reset,
  clearHistory,
  resetStats,
  setLoading,
  multiply,
  divide,
  square,
  squareRoot
} = counterSlice.actions;

// Selectors (helper functions to access state)
export const selectCounter = (state) => state.counter.value;
export const selectCounterHistory = (state) => state.counter.history;
export const selectCounterStep = (state) => state.counter.step;
export const selectCounterStats = (state) => state.counter.stats;
export const selectCounterLoading = (state) => state.counter.isLoading;

// Derived selectors
export const selectLastOperation = (state) => {
  const history = state.counter.history;
  return history.length > 0 ? history[history.length - 1] : null;
};

export const selectIsPositive = (state) => state.counter.value > 0;
export const selectIsNegative = (state) => state.counter.value < 0;
export const selectIsZero = (state) => state.counter.value === 0;

// Export reducer
export default counterSlice.reducer;