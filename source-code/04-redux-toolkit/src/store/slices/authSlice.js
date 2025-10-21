import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for login simulation
export const loginAsync = createAsyncThunk(
  'auth/login',
  async ({ username, password }, { rejectWithValue }) => {
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock authentication logic
      const validUsers = [
        { id: 1, username: 'admin', password: 'admin123', role: 'admin', name: 'Admin User' },
        { id: 2, username: 'user', password: 'user123', role: 'user', name: 'Regular User' },
        { id: 3, username: 'john', password: 'john123', role: 'user', name: 'John Doe' },
        { id: 4, username: 'jane', password: 'jane123', role: 'moderator', name: 'Jane Smith' }
      ];

      const user = validUsers.find(u => u.username === username && u.password === password);
      
      if (user) {
        // Simulate token generation
        const token = `token_${Date.now()}_${user.id}`;
        return {
          user: {
            id: user.id,
            username: user.username,
            name: user.name,
            role: user.role
          },
          token,
          expiresAt: Date.now() + (24 * 60 * 60 * 1000) // 24 hours
        };
      } else {
        return rejectWithValue('Invalid username or password');
      }
    } catch (error) {
      return rejectWithValue('Network error occurred');
    }
  }
);

// Async thunk for logout
export const logoutAsync = createAsyncThunk(
  'auth/logout',
  async (_, { getState }) => {
    try {
      // Simulate API call to invalidate token
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Clear local storage
      localStorage.removeItem('authToken');
      localStorage.removeItem('authUser');
      
      return true;
    } catch (error) {
      // Even if API fails, we should logout locally
      localStorage.removeItem('authToken');
      localStorage.removeItem('authUser');
      return true;
    }
  }
);

// Async thunk for checking authentication status
export const checkAuthAsync = createAsyncThunk(
  'auth/checkAuth',
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('authToken');
      const userStr = localStorage.getItem('authUser');
      
      if (token && userStr) {
        const user = JSON.parse(userStr);
        // Simulate token validation
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Check if token is expired (mock validation)
        const tokenData = token.split('_');
        const tokenTime = parseInt(tokenData[1]);
        const expiresAt = tokenTime + (24 * 60 * 60 * 1000);
        
        if (Date.now() < expiresAt) {
          return {
            user,
            token,
            expiresAt
          };
        } else {
          throw new Error('Token expired');
        }
      } else {
        throw new Error('No authentication data found');
      }
    } catch (error) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('authUser');
      return rejectWithValue('Authentication failed');
    }
  }
);

// Initial state
const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  loginAttempts: 0,
  lastLoginTime: null,
  sessionDuration: 0,
  permissions: [],
  preferences: {
    theme: 'light',
    language: 'th',
    notifications: true
  }
};

// Auth slice
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Clear error
    clearError: (state) => {
      state.error = null;
    },

    // Update user profile
    updateProfile: (state, action) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        // Update localStorage
        localStorage.setItem('authUser', JSON.stringify(state.user));
      }
    },

    // Set user preferences
    setPreferences: (state, action) => {
      state.preferences = { ...state.preferences, ...action.payload };
    },

    // Reset login attempts
    resetLoginAttempts: (state) => {
      state.loginAttempts = 0;
    },

    // Update session duration (for demo purposes)
    updateSessionDuration: (state) => {
      if (state.lastLoginTime) {
        state.sessionDuration = Date.now() - state.lastLoginTime;
      }
    },

    // Set permissions based on role
    setPermissions: (state, action) => {
      state.permissions = action.payload;
    },

    // Manual logout (without async)
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.permissions = [];
      state.sessionDuration = 0;
      state.lastLoginTime = null;
      localStorage.removeItem('authToken');
      localStorage.removeItem('authUser');
    }
  },
  extraReducers: (builder) => {
    builder
      // Login async cases
      .addCase(loginAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.lastLoginTime = Date.now();
        state.loginAttempts = 0;
        state.error = null;
        
        // Set permissions based on role
        const role = action.payload.user.role;
        if (role === 'admin') {
          state.permissions = ['read', 'write', 'delete', 'manage_users', 'system_config'];
        } else if (role === 'moderator') {
          state.permissions = ['read', 'write', 'delete'];
        } else {
          state.permissions = ['read', 'write'];
        }

        // Save to localStorage
        localStorage.setItem('authToken', action.payload.token);
        localStorage.setItem('authUser', JSON.stringify(action.payload.user));
      })
      .addCase(loginAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
        state.loginAttempts += 1;
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
      })

      // Logout async cases
      .addCase(logoutAsync.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(logoutAsync.fulfilled, (state) => {
        state.isLoading = false;
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.permissions = [];
        state.sessionDuration = 0;
        state.lastLoginTime = null;
        state.error = null;
      })
      .addCase(logoutAsync.rejected, (state) => {
        // Force logout even if API fails
        state.isLoading = false;
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.permissions = [];
        state.sessionDuration = 0;
        state.lastLoginTime = null;
      })

      // Check auth async cases
      .addCase(checkAuthAsync.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(checkAuthAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.error = null;

        // Set permissions based on role
        const role = action.payload.user.role;
        if (role === 'admin') {
          state.permissions = ['read', 'write', 'delete', 'manage_users', 'system_config'];
        } else if (role === 'moderator') {
          state.permissions = ['read', 'write', 'delete'];
        } else {
          state.permissions = ['read', 'write'];
        }
      })
      .addCase(checkAuthAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        state.permissions = [];
      });
  }
});

// Export actions
export const {
  clearError,
  updateProfile,
  setPreferences,
  resetLoginAttempts,
  updateSessionDuration,
  setPermissions,
  logout
} = authSlice.actions;

// Selectors
export const selectAuth = (state) => state.auth;
export const selectUser = (state) => state.auth.user;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectIsLoading = (state) => state.auth.isLoading;
export const selectAuthError = (state) => state.auth.error;
export const selectUserRole = (state) => state.auth.user?.role;
export const selectPermissions = (state) => state.auth.permissions;
export const selectPreferences = (state) => state.auth.preferences;
export const selectLoginAttempts = (state) => state.auth.loginAttempts;
export const selectSessionDuration = (state) => state.auth.sessionDuration;

// Permission checker selectors
export const selectCanRead = (state) => state.auth.permissions.includes('read');
export const selectCanWrite = (state) => state.auth.permissions.includes('write');
export const selectCanDelete = (state) => state.auth.permissions.includes('delete');
export const selectCanManageUsers = (state) => state.auth.permissions.includes('manage_users');
export const selectCanManageSystem = (state) => state.auth.permissions.includes('system_config');

export const selectIsAdmin = (state) => state.auth.user?.role === 'admin';
export const selectIsModerator = (state) => state.auth.user?.role === 'moderator';
export const selectIsUser = (state) => state.auth.user?.role === 'user';

// Export reducer
export default authSlice.reducer;