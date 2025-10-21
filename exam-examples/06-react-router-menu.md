# React Router และ Navigation Examples

## แผนผังการทำงาน React Router

```
Browser URL Changes
         ↓
React Router (BrowserRouter)
         ↓
Route Matching
         ↓
Component Rendering
         ↓
Navigation Links (Link/NavLink)
         ↓
Update URL (programmatically or by click)
```

## โครงสร้างโปรเจ็กต์

```
src/
├── components/
│   ├── Layout/
│   │   ├── Header.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Footer.jsx
│   │   └── Layout.jsx
│   ├── Navigation/
│   │   ├── MainMenu.jsx
│   │   ├── Breadcrumb.jsx
│   │   └── ProtectedRoute.jsx
│   └── UI/
│       ├── LoadingSpinner.jsx
│       └── ErrorBoundary.jsx
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── Products/
│   │   ├── ProductList.jsx
│   │   ├── ProductDetail.jsx
│   │   └── ProductCreate.jsx
│   ├── Users/
│   │   ├── UserProfile.jsx
│   │   ├── UserEdit.jsx
│   │   └── UserSettings.jsx
│   ├── Auth/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── ForgotPassword.jsx
│   └── NotFound.jsx
├── hooks/
│   ├── useAuth.js
│   └── useNavigation.js
└── App.jsx
```

## 1. Basic Router Setup (App.jsx)

```jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import ProductList from './pages/Products/ProductList';
import ProductDetail from './pages/Products/ProductDetail';
import ProductCreate from './pages/Products/ProductCreate';
import UserProfile from './pages/Users/UserProfile';
import UserEdit from './pages/Users/UserEdit';
import UserSettings from './pages/Users/UserSettings';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import NotFound from './pages/NotFound';
import ProtectedRoute from './components/Navigation/ProtectedRoute';
import { AuthProvider } from './contexts/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            
            {/* Product Routes */}
            <Route path="/products" element={<ProductList />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            
            {/* Auth Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Protected Routes */}
            <Route path="/profile" element={
              <ProtectedRoute>
                <UserProfile />
              </ProtectedRoute>
            } />
            
            <Route path="/profile/edit" element={
              <ProtectedRoute>
                <UserEdit />
              </ProtectedRoute>
            } />
            
            <Route path="/settings" element={
              <ProtectedRoute>
                <UserSettings />
              </ProtectedRoute>
            } />
            
            <Route path="/products/create" element={
              <ProtectedRoute requireRole="admin">
                <ProductCreate />
              </ProtectedRoute>
            } />
            
            {/* Nested Routes */}
            <Route path="/dashboard/*" element={
              <ProtectedRoute>
                <DashboardRoutes />
              </ProtectedRoute>
            } />
            
            {/* Catch-all route for 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
}

// Nested Dashboard Routes
const DashboardRoutes = () => {
  return (
    <Routes>
      <Route index element={<DashboardHome />} />
      <Route path="analytics" element={<Analytics />} />
      <Route path="reports" element={<Reports />} />
      <Route path="users" element={<UserManagement />} />
      <Route path="users/:userId" element={<UserDetail />} />
    </Routes>
  );
};

export default App;
```

## 2. Layout Component

```jsx
// components/Layout/Layout.jsx
import React from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';
import Breadcrumb from '../Navigation/Breadcrumb';
import './Layout.css';

const Layout = ({ children }) => {
  const location = useLocation();
  
  // Hide sidebar on auth pages
  const hidesidebar = ['/login', '/register'].includes(location.pathname);
  
  // Hide breadcrumb on home page
  const showBreadcrumb = location.pathname !== '/';

  return (
    <div className="layout">
      <Header />
      
      <div className="main-container">
        {!hidesidebar && <Sidebar />}
        
        <main className={`content ${hidesidebar ? 'full-width' : ''}`}>
          {showBreadcrumb && <Breadcrumb />}
          <div className="page-content">
            {children}
          </div>
        </main>
      </div>
      
      <Footer />
    </div>
  );
};

export default Layout;
```

## 3. Main Navigation Menu

```jsx
// components/Navigation/MainMenu.jsx
import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import './MainMenu.css';

const MainMenu = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const menuItems = [
    {
      label: 'Home',
      path: '/',
      icon: '🏠',
      public: true
    },
    {
      label: 'Products',
      path: '/products',
      icon: '📦',
      public: true,
      children: [
        { label: 'All Products', path: '/products' },
        { label: 'Categories', path: '/products/categories' },
        ...(user?.role === 'admin' ? [
          { label: 'Create Product', path: '/products/create' }
        ] : [])
      ]
    },
    {
      label: 'About',
      path: '/about',
      icon: 'ℹ️',
      public: true
    },
    {
      label: 'Contact',
      path: '/contact',
      icon: '📞',
      public: true
    },
    ...(user ? [
      {
        label: 'Dashboard',
        path: '/dashboard',
        icon: '📊',
        children: [
          { label: 'Overview', path: '/dashboard' },
          { label: 'Analytics', path: '/dashboard/analytics' },
          { label: 'Reports', path: '/dashboard/reports' },
          ...(user?.role === 'admin' ? [
            { label: 'User Management', path: '/dashboard/users' }
          ] : [])
        ]
      },
      {
        label: 'Profile',
        path: '/profile',
        icon: '👤',
        children: [
          { label: 'View Profile', path: '/profile' },
          { label: 'Edit Profile', path: '/profile/edit' },
          { label: 'Settings', path: '/settings' }
        ]
      }
    ] : [])
  ];

  const renderMenuItem = (item, index) => {
    const hasChildren = item.children && item.children.length > 0;
    const isActive = location.pathname === item.path || 
                     (hasChildren && item.children.some(child => 
                       location.pathname === child.path));

    if (hasChildren) {
      return (
        <li key={index} className={`menu-item dropdown ${isActive ? 'active' : ''}`}>
          <div className="menu-link">
            <span className="icon">{item.icon}</span>
            <span className="label">{item.label}</span>
            <span className="arrow">▼</span>
          </div>
          <ul className="submenu">
            {item.children.map((child, childIndex) => (
              <li key={childIndex}>
                <NavLink 
                  to={child.path}
                  className={({ isActive }) => isActive ? 'active' : ''}
                >
                  {child.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </li>
      );
    }

    return (
      <li key={index} className="menu-item">
        <NavLink 
          to={item.path}
          className={({ isActive }) => isActive ? 'active' : ''}
        >
          <span className="icon">{item.icon}</span>
          <span className="label">{item.label}</span>
        </NavLink>
      </li>
    );
  };

  return (
    <nav className="main-menu">
      {/* Mobile Menu Toggle */}
      <button 
        className="menu-toggle"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        ☰
      </button>

      <ul className={`menu-list ${isMenuOpen ? 'open' : ''}`}>
        {menuItems.map((item, index) => {
          // Show public items or authenticated user items
          if (item.public || user) {
            return renderMenuItem(item, index);
          }
          return null;
        })}
      </ul>

      {/* User Section */}
      <div className="user-section">
        {user ? (
          <div className="user-menu">
            <div className="user-info">
              <img 
                src={user.avatar || '/default-avatar.png'} 
                alt={user.name} 
                className="user-avatar"
              />
              <span className="user-name">{user.name}</span>
            </div>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        ) : (
          <div className="auth-links">
            <NavLink to="/login" className="login-link">Login</NavLink>
            <NavLink to="/register" className="register-link">Register</NavLink>
          </div>
        )}
      </div>
    </nav>
  );
};

export default MainMenu;
```

## 4. Breadcrumb Navigation

```jsx
// components/Navigation/Breadcrumb.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Breadcrumb.css';

const Breadcrumb = () => {
  const location = useLocation();
  
  // Create breadcrumb items from pathname
  const pathnames = location.pathname.split('/').filter(x => x);
  
  // Breadcrumb labels mapping
  const breadcrumbLabels = {
    'products': 'Products',
    'create': 'Create New',
    'edit': 'Edit',
    'profile': 'Profile',
    'settings': 'Settings',
    'dashboard': 'Dashboard',
    'analytics': 'Analytics',
    'reports': 'Reports',
    'users': 'Users',
    'about': 'About Us',
    'contact': 'Contact Us'
  };

  const getBreadcrumbLabel = (pathname, index) => {
    // Check if it's a dynamic ID (number)
    if (!isNaN(pathname)) {
      return `Item ${pathname}`;
    }
    
    return breadcrumbLabels[pathname] || pathname.charAt(0).toUpperCase() + pathname.slice(1);
  };

  if (pathnames.length === 0) {
    return null;
  }

  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <ol className="breadcrumb-list">
        {/* Home link */}
        <li className="breadcrumb-item">
          <Link to="/" className="breadcrumb-link">
            🏠 Home
          </Link>
        </li>
        
        {/* Dynamic breadcrumb items */}
        {pathnames.map((pathname, index) => {
          const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
          const isLast = index === pathnames.length - 1;
          const label = getBreadcrumbLabel(pathname, index);

          return (
            <li key={routeTo} className="breadcrumb-item">
              <span className="breadcrumb-separator">/</span>
              {isLast ? (
                <span className="breadcrumb-current" aria-current="page">
                  {label}
                </span>
              ) : (
                <Link to={routeTo} className="breadcrumb-link">
                  {label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
```

## 5. Protected Route Component

```jsx
// components/Navigation/ProtectedRoute.jsx
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import LoadingSpinner from '../UI/LoadingSpinner';

const ProtectedRoute = ({ 
  children, 
  requireRole = null, 
  redirectTo = '/login' 
}) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Show loading while checking authentication
  if (loading) {
    return <LoadingSpinner />;
  }

  // Redirect to login if not authenticated
  if (!user) {
    return (
      <Navigate 
        to={redirectTo} 
        state={{ from: location.pathname }}
        replace 
      />
    );
  }

  // Check role requirement
  if (requireRole && user.role !== requireRole) {
    return (
      <div className="access-denied">
        <h2>Access Denied</h2>
        <p>You don't have permission to access this page.</p>
        <p>Required role: {requireRole}</p>
        <p>Your role: {user.role}</p>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
```

## 6. Navigation Hook

```jsx
// hooks/useNavigation.js
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from './useAuth';

export const useNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const goBack = () => {
    navigate(-1);
  };

  const goForward = () => {
    navigate(1);
  };

  const goToHome = () => {
    navigate('/');
  };

  const goToLogin = () => {
    navigate('/login', { state: { from: location.pathname } });
  };

  const goToProfile = () => {
    if (user) {
      navigate('/profile');
    } else {
      goToLogin();
    }
  };

  const goToDashboard = () => {
    if (user) {
      navigate('/dashboard');
    } else {
      goToLogin();
    }
  };

  const redirectAfterLogin = () => {
    const from = location.state?.from || '/dashboard';
    navigate(from, { replace: true });
  };

  const navigateWithParams = (path, params = {}) => {
    const searchParams = new URLSearchParams(params);
    const fullPath = searchParams.toString() 
      ? `${path}?${searchParams.toString()}`
      : path;
    navigate(fullPath);
  };

  return {
    navigate,
    location,
    goBack,
    goForward,
    goToHome,
    goToLogin,
    goToProfile,
    goToDashboard,
    redirectAfterLogin,
    navigateWithParams,
  };
};
```

## 7. Page Components with Navigation

```jsx
// pages/Products/ProductDetail.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import LoadingSpinner from '../../components/UI/LoadingSpinner';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/products/${id}`);
      
      if (!response.ok) {
        throw new Error('Product not found');
      }
      
      const data = await response.json();
      setProduct(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    navigate(`/products/${id}/edit`);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        const response = await fetch(`/api/products/${id}`, {
          method: 'DELETE',
        });
        
        if (response.ok) {
          navigate('/products', { 
            state: { message: 'Product deleted successfully' }
          });
        }
      } catch (err) {
        console.error('Delete failed:', err);
      }
    }
  };

  if (loading) return <LoadingSpinner />;
  
  if (error) {
    return (
      <div className="error-page">
        <h2>Error</h2>
        <p>{error}</p>
        <div className="error-actions">
          <button onClick={() => navigate('/products')}>
            Back to Products
          </button>
          <button onClick={() => navigate('/')}>
            Go Home
          </button>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="not-found">
        <h2>Product Not Found</h2>
        <Link to="/products">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="product-detail">
      {/* Navigation */}
      <div className="page-header">
        <button onClick={() => navigate(-1)} className="back-btn">
          ← Back
        </button>
        <h1>{product.name}</h1>
        
        {user?.role === 'admin' && (
          <div className="admin-actions">
            <button onClick={handleEdit} className="edit-btn">
              Edit Product
            </button>
            <button onClick={handleDelete} className="delete-btn">
              Delete Product
            </button>
          </div>
        )}
      </div>

      {/* Product Content */}
      <div className="product-content">
        <div className="product-image">
          <img src={product.image} alt={product.name} />
        </div>
        
        <div className="product-info">
          <p className="price">${product.price}</p>
          <p className="description">{product.description}</p>
          
          <div className="product-meta">
            <p><strong>Category:</strong> 
              <Link to={`/products?category=${product.category}`}>
                {product.category}
              </Link>
            </p>
            <p><strong>Stock:</strong> {product.stock}</p>
            <p><strong>Rating:</strong> {product.rating}/5</p>
          </div>

          <div className="actions">
            <button className="add-to-cart">Add to Cart</button>
            <Link to="/products" className="continue-shopping">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="related-products">
        <h3>Related Products</h3>
        <div className="product-grid">
          {product.related?.map(relatedProduct => (
            <Link 
              key={relatedProduct.id} 
              to={`/products/${relatedProduct.id}`}
              className="product-card"
            >
              <img src={relatedProduct.image} alt={relatedProduct.name} />
              <h4>{relatedProduct.name}</h4>
              <p>${relatedProduct.price}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
```

## 8. Query Parameters และ Search

```jsx
// pages/Products/ProductList.jsx
import React, { useState, useEffect } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  // Get query parameters
  const category = searchParams.get('category') || '';
  const search = searchParams.get('search') || '';
  const sort = searchParams.get('sort') || 'name';
  const page = parseInt(searchParams.get('page')) || 1;

  useEffect(() => {
    fetchProducts();
  }, [searchParams]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        category,
        search,
        sort,
        page: page.toString(),
        limit: '12'
      });
      
      const response = await fetch(`/api/products?${params}`);
      const data = await response.json();
      setProducts(data.products);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateSearchParams = (updates) => {
    const newParams = new URLSearchParams(searchParams);
    
    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        newParams.set(key, value);
      } else {
        newParams.delete(key);
      }
    });
    
    setSearchParams(newParams);
  };

  const handleSearch = (searchTerm) => {
    updateSearchParams({ search: searchTerm, page: 1 });
  };

  const handleCategoryFilter = (categoryName) => {
    updateSearchParams({ category: categoryName, page: 1 });
  };

  const handleSortChange = (sortBy) => {
    updateSearchParams({ sort: sortBy, page: 1 });
  };

  const handlePageChange = (newPage) => {
    updateSearchParams({ page: newPage });
  };

  return (
    <div className="product-list">
      <div className="page-header">
        <h1>Products</h1>
        <Link to="/products/create" className="create-btn">
          Add New Product
        </Link>
      </div>

      {/* Filters */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
        />
        
        <select 
          value={category} 
          onChange={(e) => handleCategoryFilter(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="clothing">Clothing</option>
          <option value="books">Books</option>
        </select>
        
        <select 
          value={sort} 
          onChange={(e) => handleSortChange(e.target.value)}
        >
          <option value="name">Sort by Name</option>
          <option value="price">Sort by Price</option>
          <option value="rating">Sort by Rating</option>
        </select>
      </div>

      {/* Products Grid */}
      {loading ? (
        <div>Loading products...</div>
      ) : (
        <div className="products-grid">
          {products.map(product => (
            <Link 
              key={product.id}
              to={`/products/${product.id}`}
              className="product-card"
            >
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p className="price">${product.price}</p>
              <p className="category">{product.category}</p>
            </Link>
          ))}
        </div>
      )}

      {/* Pagination */}
      <div className="pagination">
        <button 
          disabled={page === 1}
          onClick={() => handlePageChange(page - 1)}
        >
          Previous
        </button>
        
        <span>Page {page}</span>
        
        <button onClick={() => handlePageChange(page + 1)}>
          Next
        </button>
      </div>
    </div>
  );
};

export default ProductList;
```

## สรุปแนวคิด React Router

### Core Concepts
- **BrowserRouter**: Router component ที่ใช้ HTML5 history API
- **Routes/Route**: กำหนด path และ component ที่จะ render
- **Link/NavLink**: การสร้าง navigation links
- **useNavigate**: Hook สำหรับ programmatic navigation
- **useLocation**: Hook สำหรับดึงข้อมูล current location
- **useParams**: Hook สำหรับดึง URL parameters

### Advanced Features
- **Nested Routes**: Routes ภายใน Routes อื่น
- **Protected Routes**: Routes ที่ต้อง authentication
- **Query Parameters**: การจัดการ URL search parameters
- **Dynamic Routes**: Routes ที่มี parameters
- **Route Guards**: การตรวจสอบสิทธิ์ก่อนเข้าถึง route