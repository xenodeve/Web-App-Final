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

## 1. Base API Service Configuration

```javascript
// services/api.js
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001/api';

// HTTP Client configuration
class ApiClient {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.defaultHeaders = {
      'Content-Type': 'application/json',
    };
  }

  // Get auth token from localStorage
  getAuthToken() {
    return localStorage.getItem('authToken');
  }

  // Build headers with authentication
  buildHeaders(customHeaders = {}) {
    const headers = { ...this.defaultHeaders, ...customHeaders };
    
    const token = this.getAuthToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
    
    return headers;
  }

  // Build full URL
  buildUrl(endpoint) {
    return `${this.baseURL}${endpoint}`;
  }

  // Generic request method
  async request(method, endpoint, data = null, customHeaders = {}) {
    const url = this.buildUrl(endpoint);
    const headers = this.buildHeaders(customHeaders);

    const config = {
      method: method.toUpperCase(),
      headers,
    };

    // Add body for POST, PUT, PATCH requests
    if (data && ['POST', 'PUT', 'PATCH'].includes(method.toUpperCase())) {
      config.body = JSON.stringify(data);
    }

    try {
      const response = await fetch(url, config);
      
      // Handle different response types
      const contentType = response.headers.get('Content-Type');
      let responseData;
      
      if (contentType && contentType.includes('application/json')) {
        responseData = await response.json();
      } else {
        responseData = await response.text();
      }

      if (!response.ok) {
        throw new ApiError(
          responseData.message || 'Request failed',
          response.status,
          responseData
        );
      }

      return responseData;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      
      // Network or other errors
      throw new ApiError(
        'Network error occurred',
        0,
        { originalError: error.message }
      );
    }
  }

  // HTTP Methods
  get(endpoint, customHeaders) {
    return this.request('GET', endpoint, null, customHeaders);
  }

  post(endpoint, data, customHeaders) {
    return this.request('POST', endpoint, data, customHeaders);
  }

  put(endpoint, data, customHeaders) {
    return this.request('PUT', endpoint, data, customHeaders);
  }

  patch(endpoint, data, customHeaders) {
    return this.request('PATCH', endpoint, data, customHeaders);
  }

  delete(endpoint, customHeaders) {
    return this.request('DELETE', endpoint, null, customHeaders);
  }

  // File upload method
  async uploadFile(endpoint, file, additionalData = {}) {
    const formData = new FormData();
    formData.append('file', file);
    
    // Add additional data to form
    Object.keys(additionalData).forEach(key => {
      formData.append(key, additionalData[key]);
    });

    const token = this.getAuthToken();
    const headers = {};
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
    // Don't set Content-Type for FormData - browser will set it with boundary

    try {
      const response = await fetch(this.buildUrl(endpoint), {
        method: 'POST',
        headers,
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new ApiError(
          errorData.message || 'Upload failed',
          response.status,
          errorData
        );
      }

      return await response.json();
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError('Upload failed', 0, { originalError: error.message });
    }
  }
}

// Custom Error class
class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

// Create singleton instance
const apiClient = new ApiClient();

export { apiClient, ApiError };
export default apiClient;
```

## 2. Service Modules

```javascript
// services/userService.js
import apiClient from './api';

export const userService = {
  // Get all users with pagination and filtering
  async getUsers(params = {}) {
    const queryString = new URLSearchParams({
      page: 1,
      limit: 10,
      ...params
    }).toString();
    
    return apiClient.get(`/users?${queryString}`);
  },

  // Get user by ID
  async getUserById(id) {
    return apiClient.get(`/users/${id}`);
  },

  // Create new user
  async createUser(userData) {
    return apiClient.post('/users', userData);
  },

  // Update user
  async updateUser(id, userData) {
    return apiClient.put(`/users/${id}`, userData);
  },

  // Partial update user
  async patchUser(id, updates) {
    return apiClient.patch(`/users/${id}`, updates);
  },

  // Delete user
  async deleteUser(id) {
    return apiClient.delete(`/users/${id}`);
  },

  // Get user profile
  async getProfile() {
    return apiClient.get('/users/profile');
  },

  // Update user profile
  async updateProfile(profileData) {
    return apiClient.put('/users/profile', profileData);
  },

  // Upload user avatar
  async uploadAvatar(file) {
    return apiClient.uploadFile('/users/avatar', file);
  },

  // Search users
  async searchUsers(searchTerm, filters = {}) {
    const params = {
      search: searchTerm,
      ...filters
    };
    
    const queryString = new URLSearchParams(params).toString();
    return apiClient.get(`/users/search?${queryString}`);
  }
};
```

```javascript
// services/authService.js
import apiClient from './api';

export const authService = {
  // User login
  async login(credentials) {
    const response = await apiClient.post('/auth/login', credentials);
    
    // Store token in localStorage
    if (response.token) {
      localStorage.setItem('authToken', response.token);
    }
    
    return response;
  },

  // User registration
  async register(userData) {
    return apiClient.post('/auth/register', userData);
  },

  // User logout
  async logout() {
    try {
      await apiClient.post('/auth/logout');
    } finally {
      // Clear token regardless of API response
      localStorage.removeItem('authToken');
    }
  },

  // Refresh token
  async refreshToken() {
    const response = await apiClient.post('/auth/refresh');
    
    if (response.token) {
      localStorage.setItem('authToken', response.token);
    }
    
    return response;
  },

  // Forgot password
  async forgotPassword(email) {
    return apiClient.post('/auth/forgot-password', { email });
  },

  // Reset password
  async resetPassword(token, newPassword) {
    return apiClient.post('/auth/reset-password', {
      token,
      password: newPassword
    });
  },

  // Verify email
  async verifyEmail(token) {
    return apiClient.post('/auth/verify-email', { token });
  },

  // Get current user info
  async getCurrentUser() {
    return apiClient.get('/auth/me');
  }
};
```

## 3. Custom Hooks for API Operations

```javascript
// hooks/useApi.js
import { useState, useCallback } from 'react';
import { ApiError } from '../services/api';

export const useApi = (apiFunction) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const execute = useCallback(async (...args) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await apiFunction(...args);
      setData(response);
      return response;
    } catch (err) {
      const errorMessage = err instanceof ApiError 
        ? err.message 
        : 'An unexpected error occurred';
      
      setError({
        message: errorMessage,
        status: err.status || 0,
        data: err.data || null
      });
      
      throw err;
    } finally {
      setLoading(false);
    }
  }, [apiFunction]);

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  return {
    data,
    loading,
    error,
    execute,
    reset
  };
};
```

```javascript
// hooks/useFetch.js
import { useState, useEffect, useCallback } from 'react';
import { ApiError } from '../services/api';

export const useFetch = (apiFunction, dependencies = [], options = {}) => {
  const [data, setData] = useState(options.initialData || null);
  const [loading, setLoading] = useState(!options.lazy);
  const [error, setError] = useState(null);
  const [lastFetch, setLastFetch] = useState(null);

  const fetchData = useCallback(async (...args) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await apiFunction(...args);
      setData(response);
      setLastFetch(new Date());
      return response;
    } catch (err) {
      const errorMessage = err instanceof ApiError 
        ? err.message 
        : 'An unexpected error occurred';
      
      setError({
        message: errorMessage,
        status: err.status || 0,
        data: err.data || null
      });
      
      throw err;
    } finally {
      setLoading(false);
    }
  }, [apiFunction]);

  const refetch = useCallback(() => {
    return fetchData(...dependencies);
  }, [fetchData, dependencies]);

  useEffect(() => {
    if (!options.lazy && dependencies.every(dep => dep !== undefined)) {
      fetchData(...dependencies);
    }
  }, dependencies);

  return {
    data,
    loading,
    error,
    refetch,
    lastFetch
  };
};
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