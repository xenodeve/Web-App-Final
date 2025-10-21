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

## 1. Basic Router Setup (App.tsx) - TypeScript Implementation

```tsx
// Type definitions สำหรับ React Router และ Components
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Component imports พร้อม proper TypeScript types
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

// Type definitions สำหรับ Dashboard components
import DashboardHome from './pages/Dashboard/DashboardHome';
import Analytics from './pages/Dashboard/Analytics';
import Reports from './pages/Dashboard/Reports';
import UserManagement from './pages/Dashboard/UserManagement';
import UserDetail from './pages/Dashboard/UserDetail';

// Interface สำหรับ App component props (ถ้ามี)
interface AppProps {
  // สามารถเพิ่ม props ได้ในอนาคต
}

// Main App Component with TypeScript
const App: React.FC<AppProps> = () => {
  return (
    // Authentication Provider - ให้ context สำหรับการ authentication
    <AuthProvider>
      {/* Router Provider - จัดการ routing ทั้งแอป */}
      <Router>
        {/* Layout Wrapper - ครอบ content ทั้งหมด */}
        <Layout>
          {/* Routes Container - กำหนด path และ component mapping */}
          <Routes>
            {/* Public Routes - เข้าถึงได้โดยไม่ต้อง login */}
            <Route path="/" element={<Home />} />                    {/* หน้าแรก */}
            <Route path="/about" element={<About />} />              {/* เกี่ยวกับเรา */}
            <Route path="/contact" element={<Contact />} />          {/* ติดต่อเรา */}
            
            {/* Product Routes - เกี่ยวกับสินค้า */}
            <Route path="/products" element={<ProductList />} />     {/* รายการสินค้า */}
            <Route path="/products/:id" element={<ProductDetail />} /> {/* รายละเอียดสินค้า */}
            
            {/* Authentication Routes - การเข้าสู่ระบบ */}
            <Route path="/login" element={<Login />} />              {/* หน้า Login */}
            <Route path="/register" element={<Register />} />        {/* หน้าสมัครสมาชิก */}
            
            {/* Protected Routes - ต้อง login ก่อน */}
            <Route path="/profile" element={
              <ProtectedRoute>                                        {/* ป้องกัน route */}
                <UserProfile />                                       {/* หน้าโปรไฟล์ */}
              </ProtectedRoute>
            } />
            
            <Route path="/profile/edit" element={
              <ProtectedRoute>                                        {/* ป้องกัน route */}
                <UserEdit />                                          {/* แก้ไขโปรไฟล์ */}
              </ProtectedRoute>
            } />
            
            <Route path="/settings" element={
              <ProtectedRoute>                                        {/* ป้องกัน route */}
                <UserSettings />                                      {/* ตั้งค่าผู้ใช้ */}
              </ProtectedRoute>
            } />
            
            <Route path="/products/create" element={
              <ProtectedRoute requireRole="admin">                   {/* ต้องเป็น admin */}
                <ProductCreate />                                     {/* สร้างสินค้าใหม่ */}
              </ProtectedRoute>
            } />
            
            {/* Nested Routes - Routes ซ้อนกัน */}
            <Route path="/dashboard/*" element={
              <ProtectedRoute>                                        {/* ป้องกัน dashboard */}
                <DashboardRoutes />                                   {/* Dashboard routes */}
              </ProtectedRoute>
            } />
            
            {/* Catch-all route for 404 - จับ URL ที่ไม่มี */}
            <Route path="*" element={<NotFound />} />               {/* หน้า 404 */}
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
};

// Nested Dashboard Routes Component
const DashboardRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Index route - หน้าแรกของ dashboard */}
      <Route index element={<DashboardHome />} />                   {/* /dashboard */}
      
      {/* Analytics route - หน้าวิเคราะห์ข้อมูล */}
      <Route path="analytics" element={<Analytics />} />           {/* /dashboard/analytics */}
      
      {/* Reports route - หน้ารายงาน */}
      <Route path="reports" element={<Reports />} />               {/* /dashboard/reports */}
      
      {/* User Management routes - จัดการผู้ใช้ */}
      <Route path="users" element={<UserManagement />} />          {/* /dashboard/users */}
      <Route path="users/:userId" element={<UserDetail />} />      {/* /dashboard/users/123 */}
    </Routes>
  );
};

export default App;
```

### แผนผังโครงสร้าง App Component
```
App Component Architecture:
┌─────────────────────────────────────────────────────────────┐
│                    AuthProvider                             │
├─────────────────────────────────────────────────────────────┤
│ • จัดการ authentication state                               │
│ • ให้ user context ทั่วทั้งแอป                               │
└─────────────────────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────────────────────┐
│                    BrowserRouter                            │
├─────────────────────────────────────────────────────────────┤
│ • จัดการ URL และ browser history                            │
│ • ทำให้สามารถใช้ navigation ได้                             │
└─────────────────────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────────────────────┐
│                      Layout                                 │
├─────────────────────────────────────────────────────────────┤
│ • Header, Sidebar, Footer                                  │
│ • Breadcrumb navigation                                     │
│ • Responsive layout structure                               │
└─────────────────────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────────────────────┐
│                      Routes                                 │
├─────────────────────────────────────────────────────────────┤
│ Public Routes    │ Auth Routes     │ Protected Routes        │
│ • Home          │ • Login         │ • Profile               │
│ • About         │ • Register      │ • Dashboard            │
│ • Contact       │                 │ • Admin functions       │
│ • Products      │                 │                        │
└─────────────────────────────────────────────────────────────┘
```

## 2. Layout Component (TypeScript Implementation)

```tsx
// components/Layout/Layout.tsx
import React from 'react';
import { useLocation } from 'react-router-dom';

// Import child components with TypeScript
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';
import Breadcrumb from '../Navigation/Breadcrumb';
import './Layout.css';

// Props interface สำหรับ Layout component
interface LayoutProps {
  children: React.ReactNode; // Type สำหรับ child components
}

// Type สำหรับ paths ที่ต้องซ่อน sidebar
type AuthPath = '/login' | '/register' | '/forgot-password';

// Layout Component with TypeScript
const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation(); // Hook สำหรับดึงข้อมูล current location
  
  // Array of paths ที่ต้องซ่อน sidebar
  const authPaths: AuthPath[] = ['/login', '/register', '/forgot-password'];
  
  // ตรวจสอบว่าต้องซ่อน sidebar หรือไม่
  const hideSidebar: boolean = authPaths.includes(location.pathname as AuthPath);
  
  // ตรวจสอบว่าต้องแสดง breadcrumb หรือไม่
  const showBreadcrumb: boolean = location.pathname !== '/';
  
  // ตรวจสอบว่าเป็นหน้า admin หรือไม่
  const isAdminPage: boolean = location.pathname.startsWith('/admin');
  
  // ตรวจสอบว่าเป็นหน้า dashboard หรือไม่
  const isDashboard: boolean = location.pathname.startsWith('/dashboard');

  return (
    <div className="layout">
      {/* Header Component - แสดงทุกหน้า */}
      <Header />
      
      {/* Main Container - บรรจุ sidebar และ content */}
      <div className="main-container">
        {/* Conditional Sidebar - แสดงตาม condition */}
        {!hideSidebar && (
          <Sidebar 
            isAdmin={isAdminPage}     // ส่ง props บอกว่าเป็น admin page
            isDashboard={isDashboard} // ส่ง props บอกว่าเป็น dashboard
          />
        )}
        
        {/* Main Content Area */}
        <main 
          className={`content ${
            hideSidebar ? 'full-width' : '' // เพิ่ม class เมื่อซ่อน sidebar
          } ${
            isDashboard ? 'dashboard-content' : '' // เพิ่ม class สำหรับ dashboard
          }`}
        >
          {/* Conditional Breadcrumb - แสดงตาม condition */}
          {showBreadcrumb && <Breadcrumb />}
          
          {/* Page Content Container */}
          <div className="page-content">
            {children} {/* Render child components ที่ส่งเข้ามา */}
          </div>
        </main>
      </div>
      
      {/* Footer Component - แสดงทุกหน้า */}
      <Footer />
    </div>
  );
};

export default Layout;
```

### แผนผังการทำงาน Layout Component
```
Layout Component Flow:
┌─────────────────────────────────────────────────────────────┐
│                    Layout Container                         │
├─────────────────────────────────────────────────────────────┤
│                      Header                                 │
│ • Logo, Navigation, User menu                              │
│ • Search bar, Notifications                                │
└─────────────────────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────────────────────┐
│                  Main Container                             │
├─────────────────────────────────────────────────────────────┤
│ Sidebar (Conditional) │        Main Content                │
│ • Navigation menu     │ • Breadcrumb (Conditional)        │
│ • Admin/User links    │ • Page Content                     │
│ • Dashboard links     │   - Dynamic children components   │
│                       │   - Route-specific content        │
└─────────────────────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────────────────────┐
│                      Footer                                 │
├─────────────────────────────────────────────────────────────┤
│ • Copyright, Links, Contact info                           │
│ • Social media, Legal pages                                │
└─────────────────────────────────────────────────────────────┘

Conditional Rendering Logic:
┌─────────────────────────────────────────────────────────────┐
│              Location Path Analysis                         │
├─────────────────────────────────────────────────────────────┤
│ Auth Pages (/login, /register) → Hide Sidebar              │
│ Home Page (/) → Hide Breadcrumb                            │
│ Admin Pages (/admin/*) → Admin Sidebar                     │
│ Dashboard (/dashboard/*) → Dashboard Sidebar               │
│ Regular Pages → Show All Components                         │
└─────────────────────────────────────────────────────────────┘
```

## 3. Main Navigation Menu (TypeScript Implementation)

```tsx
// components/Navigation/MainMenu.tsx
import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import './MainMenu.css';

// Type definitions สำหรับ menu structure
interface MenuItem {
  label: string;              // ชื่อที่แสดงใน menu
  path: string;               // Path URL
  icon: string;               // Icon emoji หรือ string
  public?: boolean;           // เข้าถึงได้โดยไม่ต้อง login
  children?: SubMenuItem[];   // Sub menu items
  requireRole?: UserRole;     // Role ที่ต้องการ
}

interface SubMenuItem {
  label: string;
  path: string;
  requireRole?: UserRole;
}

// Type สำหรับ user roles
type UserRole = 'admin' | 'user' | 'moderator' | 'guest';

// User interface จาก auth context
interface User {
  id: number;
  name: string;
  email: string;
  avatar?: string;
  role: UserRole;
}

// Props interface (empty ในกรณีนี้)
interface MainMenuProps {}

// Main Menu Component with TypeScript
const MainMenu: React.FC<MainMenuProps> = () => {
  const { user, logout } = useAuth();           // Hook สำหรับ authentication
  const location = useLocation();               // Hook สำหรับ current location
  const navigate = useNavigate();               // Hook สำหรับ navigation
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false); // Mobile menu state

  // ฟังก์ชัน logout พร้อม error handling
  const handleLogout = async (): Promise<void> => {
    try {
      await logout();                           // เรียก logout function
      navigate('/');                            // นำทางไปหน้าแรก
    } catch (error) {
      console.error('Logout failed:', error);   // Log error
      // สามารถแสดง toast notification ได้
    }
  };

  // Menu configuration พร้อม type safety
  const menuItems: MenuItem[] = [
    {
      label: 'Home',
      path: '/',
      icon: '🏠',
      public: true                              // Public route
    },
    {
      label: 'Products',
      path: '/products',
      icon: '📦',
      public: true,
      children: [                               // Sub menu items
        { label: 'All Products', path: '/products' },
        { label: 'Categories', path: '/products/categories' },
        // Conditional admin menu
        ...(user?.role === 'admin' ? [
          { label: 'Create Product', path: '/products/create', requireRole: 'admin' as UserRole }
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
    // Conditional authenticated user menus
    ...(user ? [
      {
        label: 'Dashboard',
        path: '/dashboard',
        icon: '📊',
        children: [
          { label: 'Overview', path: '/dashboard' },
          { label: 'Analytics', path: '/dashboard/analytics' },
          { label: 'Reports', path: '/dashboard/reports' },
          // Admin-only menu items
          ...(user?.role === 'admin' ? [
            { label: 'User Management', path: '/dashboard/users', requireRole: 'admin' as UserRole }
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
    ] as MenuItem[] : [])                       // Cast เป็น MenuItem array
  ];

  // ฟังก์ชัน render menu item พร้อม type safety
  const renderMenuItem = (item: MenuItem, index: number): React.ReactElement => {
    const hasChildren: boolean = item.children && item.children.length > 0; // ตรวจสอบ sub menu
    
    // ตรวจสอบ active state
    const isActive: boolean = location.pathname === item.path || 
                              (hasChildren && item.children!.some((child: SubMenuItem) => 
                                location.pathname === child.path));

    // Render dropdown menu
    if (hasChildren) {
      return (
        <li key={index} className={`menu-item dropdown ${isActive ? 'active' : ''}`}>
          <div className="menu-link">
            <span className="icon">{item.icon}</span>     {/* Icon display */}
            <span className="label">{item.label}</span>   {/* Menu label */}
            <span className="arrow">▼</span>               {/* Dropdown arrow */}
          </div>
          
          {/* Sub menu list */}
          <ul className="submenu">
            {item.children!.map((child: SubMenuItem, childIndex: number) => {
              // ตรวจสอบ role permission
              const hasPermission: boolean = !child.requireRole || user?.role === child.requireRole;
              
              if (!hasPermission) return null;
              
              return (
                <li key={childIndex}>
                  <NavLink 
                    to={child.path}
                    className={({ isActive }): string => isActive ? 'active' : ''} // Type-safe className
                  >
                    {child.label}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </li>
      );
    }

    // Render regular menu item
    return (
      <li key={index} className="menu-item">
        <NavLink 
          to={item.path}
          className={({ isActive }): string => isActive ? 'active' : ''}
        >
          <span className="icon">{item.icon}</span>       {/* Menu icon */}
          <span className="label">{item.label}</span>     {/* Menu label */}
        </NavLink>
      </li>
    );
  };

  return (
    <nav className="main-menu">
      {/* Mobile Menu Toggle Button */}
      <button 
        className="menu-toggle"
        onClick={() => setIsMenuOpen(!isMenuOpen)}    // Toggle mobile menu
        aria-label="Toggle mobile menu"               // Accessibility
      >
        ☰
      </button>

      {/* Main Menu List */}
      <ul className={`menu-list ${isMenuOpen ? 'open' : ''}`}>
        {menuItems.map((item: MenuItem, index: number) => {
          // ตรวจสอบ visibility: public items หรือ authenticated user items
          if (item.public || user) {
            return renderMenuItem(item, index);
          }
          return null;
        })}
      </ul>

      {/* User Section */}
      <div className="user-section">
        {user ? (
          /* Authenticated User Menu */
          <div className="user-menu">
            <div className="user-info">
              <img 
                src={user.avatar || '/default-avatar.png'}  // Fallback avatar
                alt={user.name} 
                className="user-avatar"
                onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => {
                  (e.target as HTMLImageElement).src = '/default-avatar.png'; // Error fallback
                }}
              />
              <span className="user-name">{user.name}</span>
            </div>
            <button 
              onClick={handleLogout} 
              className="logout-btn"
              type="button"                             // Explicit button type
            >
              Logout
            </button>
          </div>
        ) : (
          /* Guest User Auth Links */
          <div className="auth-links">
            <NavLink 
              to="/login" 
              className="login-link"
            >
              Login
            </NavLink>
            <NavLink 
              to="/register" 
              className="register-link"
            >
              Register
            </NavLink>
          </div>
        )}
      </div>
    </nav>
  );
};

export default MainMenu;
```

## 4. Breadcrumb Navigation (TypeScript Implementation)

```tsx
// components/Navigation/Breadcrumb.tsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Breadcrumb.css';

// Type definitions สำหรับ breadcrumb
interface BreadcrumbItem {
  label: string;     // ข้อความที่จะแสดง
  path: string;      // Path URL
  isLast: boolean;   // เป็น item สุดท้ายหรือไม่
}

// Type สำหรับ breadcrumb labels mapping
type BreadcrumbLabels = Record<string, string>;

// Props interface
interface BreadcrumbProps {}

// Breadcrumb Component with TypeScript
const Breadcrumb: React.FC<BreadcrumbProps> = () => {
  const location = useLocation();                    // Hook สำหรับ current location
  
  // แยก pathname เป็น array และกรองค่าว่าง
  const pathnames: string[] = location.pathname.split('/').filter((x: string) => x);
  
  // Mapping object สำหรับแปลง path เป็น label
  const breadcrumbLabels: BreadcrumbLabels = {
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
    'contact': 'Contact Us',
    'categories': 'Categories',
    'orders': 'Orders',
    'admin': 'Administration',
    'api': 'API Management'
  };

  // ฟังก์ชันสร้าง breadcrumb label พร้อม type safety
  const getBreadcrumbLabel = (pathname: string, index: number): string => {
    // ตรวจสอบว่าเป็น dynamic ID (ตัวเลข)
    if (!isNaN(Number(pathname))) {
      // ใช้ Number() เพื่อ type safety
      return `Item #${pathname}`;
    }
    
    // UUID pattern check (สำหรับ IDs ที่เป็น UUID)
    const uuidRegex: RegExp = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (uuidRegex.test(pathname)) {
      return `Item ${pathname.substring(0, 8)}...`;     // แสดง UUID แบบสั้น
    }
    
    // ค้นหาใน mapping หรือใช้ default formatting
    return breadcrumbLabels[pathname] || 
           pathname.charAt(0).toUpperCase() + pathname.slice(1);
  };

  // ไม่แสดง breadcrumb ถ้าอยู่ที่ home page
  if (pathnames.length === 0) {
    return null;
  }

  // สร้าง breadcrumb items array
  const breadcrumbItems: BreadcrumbItem[] = pathnames.map((pathname: string, index: number) => {
    const routeTo: string = `/${pathnames.slice(0, index + 1).join('/')}`; // สร้าง path
    const isLast: boolean = index === pathnames.length - 1;                 // ตรวจสอบ item สุดท้าย
    const label: string = getBreadcrumbLabel(pathname, index);               // ดึง label

    return {
      label,
      path: routeTo,
      isLast
    };
  });

  return (
    <nav className="breadcrumb" aria-label="Breadcrumb"> {/* Accessibility label */}
      <ol className="breadcrumb-list">
        {/* Home Link - ลิงก์ไปหน้าแรก */}
        <li className="breadcrumb-item">
          <Link 
            to="/" 
            className="breadcrumb-link"
            aria-label="Go to homepage"            // Accessibility
          >
            🏠 Home
          </Link>
        </li>
        
        {/* Dynamic Breadcrumb Items */}
        {breadcrumbItems.map((item: BreadcrumbItem) => {
          return (
            <li key={item.path} className="breadcrumb-item">
              {/* Breadcrumb Separator */}
              <span className="breadcrumb-separator" aria-hidden="true">/</span>
              
              {/* Conditional Rendering: Link vs Current Page */}
              {item.isLast ? (
                // Current page - ไม่ต้องเป็น link
                <span 
                  className="breadcrumb-current" 
                  aria-current="page"                  // Accessibility: current page
                >
                  {item.label}
                </span>
              ) : (
                // Navigation link
                <Link 
                  to={item.path} 
                  className="breadcrumb-link"
                  aria-label={`Go to ${item.label}`}   // Accessibility
                >
                  {item.label}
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

### แผนผังการทำงาน Breadcrumb
```
Breadcrumb Generation Process:
┌─────────────────────────────────────────────────────────────┐
│                     Current URL                             │
├─────────────────────────────────────────────────────────────┤
│ Example: /products/123/edit                               │
└─────────────────────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────────────────────┐
│                   Path Splitting                           │
├─────────────────────────────────────────────────────────────┤
│ Split by '/': ['products', '123', 'edit']                │
│ Filter empty strings                                       │
└─────────────────────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────────────────────┐
│                   Label Mapping                            │
├─────────────────────────────────────────────────────────────┤
│ 'products' → 'Products'                                  │
│ '123' → 'Item #123' (ID detection)                       │
│ 'edit' → 'Edit'                                          │
└─────────────────────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────────────────────┐
│                  Path Generation                           │
├─────────────────────────────────────────────────────────────┤
│ Index 0: /products                                         │
│ Index 1: /products/123                                     │
│ Index 2: /products/123/edit (current - no link)           │
└─────────────────────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────────────────────┐
│                 Final Breadcrumb                          │
├─────────────────────────────────────────────────────────────┤
│ Home / Products / Item #123 / Edit                        │
│  ^      ^         ^           ^                          │
│ Link  Link      Link     Current Page                    │
└─────────────────────────────────────────────────────────────┘
```

## 5. Protected Route Component (TypeScript Implementation)

```tsx
// components/Navigation/ProtectedRoute.tsx
import React from 'react';
import { Navigate, useLocation, Location } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import LoadingSpinner from '../UI/LoadingSpinner';

// Type definitions สำหรับ user roles
type UserRole = 'admin' | 'user' | 'moderator' | 'guest';

// User interface
interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  permissions?: string[];           // Optional permissions array
}

// Props interface สำหรับ ProtectedRoute
interface ProtectedRouteProps {
  children: React.ReactNode;        // Child components
  requireRole?: UserRole | UserRole[]; // Single role หรือ array of roles
  requirePermission?: string;       // Specific permission required
  redirectTo?: string;              // Redirect path when unauthorized
  fallback?: React.ReactNode;       // Custom fallback component
  allowedRoles?: UserRole[];        // Alternative way to specify allowed roles
}

// Interface สำหรับ location state
interface LocationState {
  from?: string;                    // Previous location path
}

// Protected Route Component with TypeScript
const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children,                         // Components ที่ต้องป้องกัน
  requireRole = null,              // Role ที่ต้องการ
  requirePermission,               // Permission ที่ต้องการ
  redirectTo = '/login',           // Default redirect path
  fallback,                        // Custom fallback UI
  allowedRoles                     // Alternative role checking
}) => {
  const { user, loading } = useAuth();  // Hook สำหรับ authentication state
  const location: Location = useLocation(); // Current location with type

  // Show loading spinner ขณะตรวจสอบ authentication
  if (loading) {
    return fallback || <LoadingSpinner />;
  }

  // Redirect to login ถ้าไม่ได้ authenticate
  if (!user) {
    const state: LocationState = { from: location.pathname }; // เก็บ current path
    
    return (
      <Navigate 
        to={redirectTo}                 // Redirect ไปหน้า login
        state={state}                   // ส่ง previous location
        replace                         // Replace current history entry
      />
    );
  }

  // ฟังก์ชันตรวจสอบ role permissions
  const hasRequiredRole = (): boolean => {
    if (!requireRole && !allowedRoles) return true; // ไม่มีข้อกำหนด role
    
    // ตรวจสอบ allowedRoles array
    if (allowedRoles && allowedRoles.length > 0) {
      return allowedRoles.includes(user.role);
    }
    
    // ตรวจสอบ requireRole
    if (requireRole) {
      // ถ้าเป็น array of roles
      if (Array.isArray(requireRole)) {
        return requireRole.includes(user.role);
      }
      // ถ้าเป็น single role
      return user.role === requireRole;
    }
    
    return true;
  };

  // ฟังก์ชันตรวจสอบ specific permissions
  const hasRequiredPermission = (): boolean => {
    if (!requirePermission) return true; // ไม่มีข้อกำหนด permission
    
    if (!user.permissions) return false; // User ไม่มี permissions
    
    return user.permissions.includes(requirePermission);
  };

  // ตรวจสอบ role requirement
  if (!hasRequiredRole()) {
    return (
      <div className="access-denied">
        <div className="access-denied-content">
          <h2>🚫 Access Denied</h2>
          <p>You don't have permission to access this page.</p>
          
          <div className="permission-details">
            <p><strong>Required role:</strong> {
              Array.isArray(requireRole) 
                ? requireRole.join(' or ')      // Array of roles
                : (requireRole || allowedRoles?.join(' or ') || 'Any authenticated user')
            }</p>
            <p><strong>Your role:</strong> {user.role}</p>
            
            {requirePermission && (
              <p><strong>Required permission:</strong> {requirePermission}</p>
            )}
          </div>
          
          <div className="access-denied-actions">
            <button 
              onClick={() => window.history.back()} // กลับหน้าก่อน
              className="btn-secondary"
            >
              Go Back
            </button>
            
            <button 
              onClick={() => window.location.href = '/'} // ไปหน้าแรก
              className="btn-primary"
            >
              Go Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ตรวจสอบ permission requirement
  if (!hasRequiredPermission()) {
    return (
      <div className="access-denied">
        <div className="access-denied-content">
          <h2>🔒 Permission Required</h2>
          <p>You need additional permissions to access this feature.</p>
          
          <div className="permission-details">
            <p><strong>Required permission:</strong> {requirePermission}</p>
            <p><strong>Your permissions:</strong> {user.permissions?.join(', ') || 'None'}</p>
          </div>
          
          <div className="access-denied-actions">
            <button 
              onClick={() => window.history.back()}
              className="btn-secondary"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Render protected content - แสดง content ถ้าผ่านการตรวจสอบ
  return <>{children}</>;
};

export default ProtectedRoute;
```

## 6. Navigation Hook (TypeScript Implementation)

```typescript
// hooks/useNavigation.ts
import { useNavigate, useLocation, NavigateFunction, Location } from 'react-router-dom';
import { useAuth } from './useAuth';

// Type definitions สำหรับ navigation
type NavigationParams = Record<string, string | number | boolean>;

// Interface สำหรับ location state
interface LocationState {
  from?: string;                    // Previous path
  returnTo?: string;               // Intended destination
  message?: string;                // Flash message
}

// Interface สำหรับ navigation options
interface NavigationOptions {
  replace?: boolean;               // Replace current history entry
  state?: LocationState;           // State to pass
}

// Interface สำหรับ hook return value
interface UseNavigationReturn {
  // Core navigation functions
  navigate: NavigateFunction;
  location: Location;
  
  // Utility navigation methods
  goBack: () => void;
  goForward: () => void;
  goToHome: () => void;
  goToLogin: (returnTo?: string) => void;
  goToProfile: () => void;
  goToDashboard: () => void;
  
  // Advanced navigation methods
  redirectAfterLogin: () => void;
  navigateWithParams: (path: string, params?: NavigationParams) => void;
  navigateWithState: (path: string, state: LocationState) => void;
  
  // Conditional navigation
  navigateIfAuthenticated: (path: string) => boolean;
  navigateIfRole: (path: string, requiredRole: string) => boolean;
  
  // Utility methods
  getCurrentPath: () => string;
  isCurrentPath: (path: string) => boolean;
  buildUrl: (path: string, params?: NavigationParams) => string;
}

// Custom Navigation Hook with TypeScript
export const useNavigation = (): UseNavigationReturn => {
  const navigate: NavigateFunction = useNavigate();  // Navigation function
  const location: Location = useLocation();          // Current location
  const { user } = useAuth();                        // Authentication state

  // Basic navigation functions
  const goBack = (): void => {
    navigate(-1);                                   // ไปหน้าก่อน
  };

  const goForward = (): void => {
    navigate(1);                                    // ไปหน้าถัดไป
  };

  const goToHome = (): void => {
    navigate('/');                                  // ไปหน้าแรก
  };

  const goToLogin = (returnTo?: string): void => {
    const from = returnTo || location.pathname;     // กำหนด path ที่จะกลับมา
    const state: LocationState = { from };          // เก็บ state
    
    navigate('/login', { state });                  // ไปหน้า login พร้อม state
  };

  const goToProfile = (): void => {
    if (user) {
      navigate('/profile');                         // ไป profile ถ้า login แล้ว
    } else {
      goToLogin('/profile');                        // ไป login และกำหนดจุดหมาย
    }
  };

  const goToDashboard = (): void => {
    if (user) {
      navigate('/dashboard');                       // ไป dashboard ถ้า login แล้ว
    } else {
      goToLogin('/dashboard');                      // ไป login และกำหนดจุดหมาย
    }
  };

  // Advanced navigation methods
  const redirectAfterLogin = (): void => {
    const state = location.state as LocationState;  // Cast location state
    const from = state?.from || '/dashboard';       // Default destination
    
    navigate(from, { replace: true });             // ไปยังจุดหมายหรือ default
  };

  const navigateWithParams = (path: string, params: NavigationParams = {}): void => {
    const searchParams = new URLSearchParams();     // สร้าง URLSearchParams
    
    // เพิ่ม parameters ลงใน URLSearchParams
    Object.entries(params).forEach(([key, value]) => {
      searchParams.append(key, String(value));      // Convert เป็น string
    });
    
    const queryString = searchParams.toString();     // สร้าง query string
    const fullPath = queryString                     // สร้าง full URL path
      ? `${path}?${queryString}` 
      : path;
    
    navigate(fullPath);                             // Navigation ไปยัง path พร้อม params
  };

  const navigateWithState = (path: string, state: LocationState): void => {
    navigate(path, { state });                      // Navigation พร้อม state
  };

  // Conditional navigation methods
  const navigateIfAuthenticated = (path: string): boolean => {
    if (user) {
      navigate(path);                               // Navigate ถ้า authenticated
      return true;
    }
    
    goToLogin(path);                                // ไป login ถ้าไม่ได้ authenticate
    return false;
  };

  const navigateIfRole = (path: string, requiredRole: string): boolean => {
    if (!user) {
      goToLogin(path);                              // ไป login ถ้าไม่ได้ login
      return false;
    }
    
    if (user.role === requiredRole) {
      navigate(path);                               // Navigate ถ้ามี role ที่ต้องการ
      return true;
    }
    
    // แสดง error หรือไปหน้า access denied
    console.warn(`Access denied: Required role '${requiredRole}', user has '${user.role}'`);
    return false;
  };

  // Utility methods
  const getCurrentPath = (): string => {
    return location.pathname;                       // คืนค่า current path
  };

  const isCurrentPath = (path: string): boolean => {
    return location.pathname === path;              // ตรวจสอบว่าเป็น current path
  };

  const buildUrl = (path: string, params: NavigationParams = {}): string => {
    const url = new URL(path, window.location.origin); // สร้าง URL object
    
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.append(key, String(value));  // เพิ่ม query parameters
    });
    
    return url.pathname + url.search;               // คืนค่า full path with params
  };

  // Return all navigation utilities
  return {
    // Core navigation
    navigate,
    location,
    
    // Basic navigation
    goBack,
    goForward,
    goToHome,
    goToLogin,
    goToProfile,
    goToDashboard,
    
    // Advanced navigation
    redirectAfterLogin,
    navigateWithParams,
    navigateWithState,
    
    // Conditional navigation
    navigateIfAuthenticated,
    navigateIfRole,
    
    // Utilities
    getCurrentPath,
    isCurrentPath,
    buildUrl
  };
};
```

### แผนผังการทำงาน Navigation Hook
```
Navigation Hook Architecture:
┌─────────────────────────────────────────────────────────────┐
│                    useNavigation Hook                        │
├─────────────────────────────────────────────────────────────┤
│ Basic Navigation     │ Advanced Navigation │ Utilities        │
│ • goBack()           │ • navigateWithParams() │ • getCurrentPath()  │
│ • goForward()        │ • navigateWithState()  │ • isCurrentPath()   │
│ • goToHome()         │ • redirectAfterLogin() │ • buildUrl()        │
│ • goToLogin()        │ • navigateIfAuth()     │                    │
│ • goToProfile()      │ • navigateIfRole()     │                    │
│ • goToDashboard()    │                          │                    │
└─────────────────────────────────────────────────────────────┘

Authentication Flow:
┌─────────────────────────────────────────────────────────────┐
│                 User Navigation Request                     │
└─────────────────────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────────────────────┐
│              Authentication Check                          │
├─────────────────────────────────────────────────────────────┤
│ Is user authenticated? │                                 │
│          Yes │          │ No                            │
│             │          │                               │
│    ┌────────┐│     ┌───────────────────┐          │
│    │Navigate││     │Redirect to Login  │          │
│    │to Target││     │with return path   │          │
│    └────────┘│     └───────────────────┘          │
└─────────────────────────────────────────────────────────────┘
```

## 7. Page Components with Navigation (TypeScript Implementation)

```tsx
// pages/Products/ProductDetail.tsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link, Params } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import LoadingSpinner from '../../components/UI/LoadingSpinner';

// Type definitions สำหรับ Product data
interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  rating: number;
  tags?: string[];              // Optional tags
  specifications?: Record<string, string>; // Product specs
  related?: RelatedProduct[];   // Related products
  createdAt: string;
  updatedAt: string;
}

interface RelatedProduct {
  id: number;
  name: string;
  price: number;
  image: string;
  rating?: number;
}

// Type สำหรับ URL parameters
interface ProductParams extends Params {
  id: string;                   // Product ID from URL
}

// Type สำหรับ component state
interface ProductDetailState {
  product: Product | null;
  loading: boolean;
  error: string | null;
}

// API Response type
interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

// Product Detail Component with TypeScript
const ProductDetail: React.FC = () => {
  const { id } = useParams<ProductParams>();        // Typed URL parameters
  const navigate = useNavigate();                   // Navigation hook
  const { user } = useAuth();                       // Authentication hook
  
  // State with proper TypeScript types
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Effect hook สำหรับ fetch product data
  useEffect(() => {
    if (id) {                                       // ตรวจสอบว่ามี ID
      fetchProduct();
    }
  }, [id]);

  // ฟังก์ชัน fetch product data พร้อม error handling
  const fetchProduct = async (): Promise<void> => {
    try {
      setLoading(true);                             // เริ่ม loading state
      setError(null);                               // Reset error state
      
      const response: Response = await fetch(`/api/products/${id}`);
      
      if (!response.ok) {
        // จัดการ HTTP error status codes
        if (response.status === 404) {
          throw new Error('Product not found');
        } else if (response.status === 403) {
          throw new Error('Access denied');
        } else {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
      }
      
      const apiResponse: ApiResponse<Product> = await response.json();
      
      if (apiResponse.success && apiResponse.data) {
        setProduct(apiResponse.data);               // Set product data
      } else {
        throw new Error(apiResponse.message || 'Failed to load product');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);                       // Set error message
      console.error('Error fetching product:', err);
    } finally {
      setLoading(false);                            // หยุด loading state
    }
  };

  // ฟังก์ชัน navigate ไปหน้า edit
  const handleEdit = (): void => {
    navigate(`/products/${id}/edit`);               // Navigate to edit page
  };

  // ฟังก์ชัน delete product พร้อม confirmation
  const handleDelete = async (): Promise<void> => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${product?.name}"? This action cannot be undone.`
    );
    
    if (confirmDelete) {
      try {
        const response: Response = await fetch(`/api/products/${id}`, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${user?.token}` // ถ้ามี token
          }
        });
        
        if (response.ok) {
          // Navigate back พร้อม success message
          navigate('/products', { 
            state: { 
              message: 'Product deleted successfully',
              type: 'success'
            }
          });
        } else {
          throw new Error(`Failed to delete product: ${response.statusText}`);
        }
      } catch (err) {
        console.error('Delete failed:', err);
        alert('Failed to delete product. Please try again.');
      }
    }
  };

  // ฟังก์ชันเพิ่มสินค้าลงตะกร้า
  const handleAddToCart = (): void => {
    // ตรวจสอบ stock availability
    if (product && product.stock > 0) {
      console.log(`Adding product ${product.id} to cart`);
      // เรียก cart service หรือ API
      alert(`Added "${product.name}" to cart!`);
    } else {
      alert('Product is out of stock!');
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="loading-container">
        <LoadingSpinner />
        <p>Loading product details...</p>
      </div>
    );
  }
  
  // Error state
  if (error) {
    return (
      <div className="error-page">
        <div className="error-content">
          <h2>⚠️ Error</h2>
          <p>{error}</p>
          
          <div className="error-actions">
            <button 
              onClick={() => navigate('/products')}
              className="btn-secondary"
            >
              Back to Products
            </button>
            
            <button 
              onClick={() => navigate('/')}
              className="btn-primary"
            >
              Go Home
            </button>
            
            <button 
              onClick={() => window.location.reload()}
              className="btn-outline"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Product not found state
  if (!product) {
    return (
      <div className="not-found">
        <div className="not-found-content">
          <h2>🔍 Product Not Found</h2>
          <p>The product you're looking for doesn't exist or has been removed.</p>
          
          <div className="not-found-actions">
            <Link to="/products" className="btn-primary">
              Browse All Products
            </Link>
            
            <button 
              onClick={() => navigate(-1)}
              className="btn-secondary"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="product-detail">
      {/* Page Header with Navigation */}
      <div className="page-header">
        <button 
          onClick={() => navigate(-1)}          // กลับหน้าก่อน
          className="back-btn"
          aria-label="Go back to previous page"
        >
          ← Back
        </button>
        
        <h1>{product.name}</h1>
        
        {/* Admin Actions - แสดงเฉพาะ admin */}
        {user?.role === 'admin' && (
          <div className="admin-actions">
            <button 
              onClick={handleEdit} 
              className="edit-btn"
              aria-label={`Edit ${product.name}`}
            >
              ✏️ Edit Product
            </button>
            
            <button 
              onClick={handleDelete} 
              className="delete-btn"
              aria-label={`Delete ${product.name}`}
            >
              🗑️ Delete Product
            </button>
          </div>
        )}
      </div>

      {/* Product Content */}
      <div className="product-content">
        {/* Product Image */}
        <div className="product-image">
          <img 
            src={product.image} 
            alt={product.name}
            onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
              (e.target as HTMLImageElement).src = '/placeholder-product.jpg'; // Fallback image
            }}
          />
        </div>
        
        {/* Product Information */}
        <div className="product-info">
          <div className="price-section">
            <span className="price">${product.price.toFixed(2)}</span>
            
            {product.rating && (
              <div className="rating">
                <span className="stars">
                  {'⭐'.repeat(Math.floor(product.rating))}
                </span>
                <span className="rating-text">{product.rating}/5</span>
              </div>
            )}
          </div>
          
          <p className="description">{product.description}</p>
          
          {/* Product Metadata */}
          <div className="product-meta">
            <div className="meta-item">
              <strong>Category:</strong>
              <Link 
                to={`/products?category=${encodeURIComponent(product.category)}`}
                className="category-link"
              >
                {product.category}
              </Link>
            </div>
            
            <div className="meta-item">
              <strong>Stock:</strong> 
              <span className={`stock ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
                {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}
              </span>
            </div>
            
            {product.tags && product.tags.length > 0 && (
              <div className="meta-item">
                <strong>Tags:</strong>
                <div className="tags">
                  {product.tags.map((tag: string, index: number) => (
                    <span key={index} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Product Specifications */}
          {product.specifications && (
            <div className="specifications">
              <h3>Specifications</h3>
              <dl className="spec-list">
                {Object.entries(product.specifications).map(([key, value]: [string, string]) => (
                  <div key={key} className="spec-item">
                    <dt>{key}:</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* Action Buttons */}
          <div className="actions">
            <button 
              onClick={handleAddToCart}
              disabled={product.stock === 0}    // Disable ถ้า out of stock
              className={`add-to-cart ${product.stock === 0 ? 'disabled' : ''}`}
            >
              {product.stock > 0 ? '🛒 Add to Cart' : '❌ Out of Stock'}
            </button>
            
            <Link 
              to="/products" 
              className="continue-shopping"
            >
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>

      {/* Related Products Section */}
      {product.related && product.related.length > 0 && (
        <div className="related-products">
          <h3>Related Products</h3>
          <div className="product-grid">
            {product.related.map((relatedProduct: RelatedProduct) => (
              <Link 
                key={relatedProduct.id} 
                to={`/products/${relatedProduct.id}`}
                className="product-card"
              >
                <div className="card-image">
                  <img 
                    src={relatedProduct.image} 
                    alt={relatedProduct.name}
                    onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                      (e.target as HTMLImageElement).src = '/placeholder-product.jpg';
                    }}
                  />
                </div>
                
                <div className="card-content">
                  <h4>{relatedProduct.name}</h4>
                  <p className="card-price">${relatedProduct.price.toFixed(2)}</p>
                  
                  {relatedProduct.rating && (
                    <div className="card-rating">
                      <span className="stars">
                        {'⭐'.repeat(Math.floor(relatedProduct.rating))}
                      </span>
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
```

## 8. Query Parameters และ Search (TypeScript Implementation)

```tsx
// pages/Products/ProductList.tsx
import React, { useState, useEffect, useCallback } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import LoadingSpinner from '../../components/UI/LoadingSpinner';

// Type definitions สำหรับ Product List
interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating?: number;
  stock: number;
  tags?: string[];
  createdAt: string;
}

// Type สำหรับ API response
interface ProductListResponse {
  products: Product[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  filters: {
    categories: string[];
    priceRange: {
      min: number;
      max: number;
    };
  };
}

// Type สำหรับ search parameters
type SortOption = 'name' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
type CategoryOption = 'electronics' | 'clothing' | 'books' | 'home' | 'sports' | '';

interface SearchFilters {
  category: CategoryOption;
  search: string;
  sort: SortOption;
  page: number;
  minPrice?: number;
  maxPrice?: number;
}

// Type สำหรับ filter update parameters
type FilterUpdates = Partial<SearchFilters>;

// Product List Component with TypeScript
const ProductList: React.FC = () => {
  const { user } = useAuth();                       // Authentication state
  const navigate = useNavigate();                   // Navigation hook
  const [searchParams, setSearchParams] = useSearchParams(); // URL search params
  
  // Component state with proper types
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [availableCategories, setAvailableCategories] = useState<string[]>([]);

  // Extract query parameters พร้อม type safety
  const getCurrentFilters = (): SearchFilters => {
    return {
      category: (searchParams.get('category') || '') as CategoryOption,
      search: searchParams.get('search') || '',
      sort: (searchParams.get('sort') || 'name') as SortOption,
      page: parseInt(searchParams.get('page') || '1', 10),
      minPrice: searchParams.get('minPrice') ? parseFloat(searchParams.get('minPrice')!) : undefined,
      maxPrice: searchParams.get('maxPrice') ? parseFloat(searchParams.get('maxPrice')!) : undefined
    };
  };

  const currentFilters = getCurrentFilters();

  // Fetch products ฟังก์ชันพร้อม error handling
  const fetchProducts = useCallback(async (): Promise<void> => {
    setLoading(true);
    setError(null);
    
    try {
      // สร้าง URLSearchParams จาก current filters
      const params = new URLSearchParams();
      
      Object.entries(currentFilters).forEach(([key, value]) => {
        if (value !== undefined && value !== '' && value !== 0) {
          params.append(key, value.toString());
        }
      });
      
      params.append('limit', '12');                 // Default items per page
      
      const response: Response = await fetch(`/api/products?${params}`);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: Failed to fetch products`);
      }
      
      const data: ProductListResponse = await response.json();
      
      setProducts(data.products);                   // Set products array
      setTotalPages(data.pagination.totalPages);    // Set pagination info
      setAvailableCategories(data.filters.categories); // Set available categories
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load products';
      setError(errorMessage);
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  }, [currentFilters]);

  // Effect hook สำหรับ fetch data เมื่อ search params เปลี่ยน
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // ฟังก์ชัน update search parameters
  const updateSearchParams = (updates: FilterUpdates): void => {
    const newParams = new URLSearchParams(searchParams);
    
    Object.entries(updates).forEach(([key, value]) => {
      if (value !== undefined && value !== '' && value !== 0) {
        newParams.set(key, value.toString());
      } else {
        newParams.delete(key);                      // ลบ parameter ถ้าเป็น empty
      }
    });
    
    setSearchParams(newParams);                     // Update URL
  };

  // Search handling functions
  const handleSearch = (searchTerm: string): void => {
    updateSearchParams({ search: searchTerm, page: 1 }); // Reset ไป page 1
  };

  const handleCategoryFilter = (categoryName: CategoryOption): void => {
    updateSearchParams({ category: categoryName, page: 1 });
  };

  const handleSortChange = (sortBy: SortOption): void => {
    updateSearchParams({ sort: sortBy, page: 1 });
  };

  const handlePageChange = (newPage: number): void => {
    updateSearchParams({ page: newPage });
  };

  const handlePriceFilter = (minPrice?: number, maxPrice?: number): void => {
    updateSearchParams({ minPrice, maxPrice, page: 1 });
  };

  // Clear all filters
  const handleClearFilters = (): void => {
    setSearchParams(new URLSearchParams()); // Clear all search params
  };

  // Debounced search input
  const [searchInput, setSearchInput] = useState<string>(currentFilters.search);
  
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchInput !== currentFilters.search) {
        handleSearch(searchInput);                  // Debounced search
      }
    }, 500);
    
    return () => clearTimeout(timeoutId);
  }, [searchInput]);

  // Loading state
  if (loading && products.length === 0) {
    return (
      <div className="loading-container">
        <LoadingSpinner />
        <p>Loading products...</p>
      </div>
    );
  }

  return (
    <div className="product-list">
      {/* Page Header */}
      <div className="page-header">
        <div className="header-content">
          <h1>Products</h1>
          <p className="subtitle">
            {products.length > 0 
              ? `Showing ${products.length} products` 
              : 'No products found'
            }
          </p>
        </div>
        
        {/* Admin: Add Product Button */}
        {user?.role === 'admin' && (
          <Link to="/products/create" className="create-btn">
            ➕ Add New Product
          </Link>
        )}
      </div>

      {/* Filters Section */}
      <div className="filters">
        <div className="filter-row">
          {/* Search Input */}
          <div className="filter-group">
            <label htmlFor="search-input">Search:</label>
            <input
              id="search-input"
              type="text"
              placeholder="Search products..."
              value={searchInput}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                setSearchInput(e.target.value)
              }
              className="search-input"
            />
          </div>
          
          {/* Category Filter */}
          <div className="filter-group">
            <label htmlFor="category-select">Category:</label>
            <select 
              id="category-select"
              value={currentFilters.category} 
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => 
                handleCategoryFilter(e.target.value as CategoryOption)
              }
              className="filter-select"
            >
              <option value="">All Categories</option>
              {availableCategories.map((category: string) => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>
          
          {/* Sort Filter */}
          <div className="filter-group">
            <label htmlFor="sort-select">Sort by:</label>
            <select 
              id="sort-select"
              value={currentFilters.sort} 
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => 
                handleSortChange(e.target.value as SortOption)
              }
              className="filter-select"
            >
              <option value="name">Name A-Z</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest First</option>
            </select>
          </div>
          
          {/* Clear Filters Button */}
          {(currentFilters.search || currentFilters.category || currentFilters.sort !== 'name') && (
            <button 
              onClick={handleClearFilters}
              className="clear-filters-btn"
            >
              ✖ Clear Filters
            </button>
          )}
        </div>
        
        {/* Price Range Filter */}
        <div className="price-filter">
          <label>Price Range:</label>
          <div className="price-inputs">
            <input
              type="number"
              placeholder="Min price"
              value={currentFilters.minPrice || ''}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                const minPrice = e.target.value ? parseFloat(e.target.value) : undefined;
                handlePriceFilter(minPrice, currentFilters.maxPrice);
              }}
              className="price-input"
            />
            <span>to</span>
            <input
              type="number"
              placeholder="Max price"
              value={currentFilters.maxPrice || ''}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                const maxPrice = e.target.value ? parseFloat(e.target.value) : undefined;
                handlePriceFilter(currentFilters.minPrice, maxPrice);
              }}
              className="price-input"
            />
          </div>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="error-message">
          <p>⚠️ Error: {error}</p>
          <button onClick={fetchProducts} className="retry-btn">
            Retry
          </button>
        </div>
      )}

      {/* Products Grid */}
      {loading ? (
        <div className="loading-overlay">
          <LoadingSpinner />
        </div>
      ) : products.length === 0 ? (
        <div className="no-products">
          <h3>🔍 No products found</h3>
          <p>Try adjusting your search criteria or browse all categories.</p>
          <button onClick={handleClearFilters} className="browse-all-btn">
            Browse All Products
          </button>
        </div>
      ) : (
        <div className="products-grid">
          {products.map((product: Product) => (
            <Link 
              key={product.id}
              to={`/products/${product.id}`}
              className="product-card"
            >
              <div className="card-image">
                <img 
                  src={product.image} 
                  alt={product.name}
                  onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                    (e.target as HTMLImageElement).src = '/placeholder-product.jpg';
                  }}
                />
              </div>
              
              <div className="card-content">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">
                  {product.description.substring(0, 100)}...
                </p>
                
                <div className="product-meta">
                  <span className="price">${product.price.toFixed(2)}</span>
                  
                  {product.rating && (
                    <div className="rating">
                      <span className="stars">
                        {'⭐'.repeat(Math.floor(product.rating))}
                      </span>
                      <span className="rating-text">({product.rating})</span>
                    </div>
                  )}
                </div>
                
                <div className="product-footer">
                  <span className="category">{product.category}</span>
                  <span className={`stock ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
                    {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>
                
                {product.tags && product.tags.length > 0 && (
                  <div className="tags">
                    {product.tags.slice(0, 3).map((tag: string, index: number) => (
                      <span key={index} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <button 
            disabled={currentFilters.page === 1}
            onClick={() => handlePageChange(currentFilters.page - 1)}
            className="pagination-btn"
          >
            ← Previous
          </button>
          
          <div className="page-numbers">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const pageNum = currentFilters.page - 2 + i;
              if (pageNum < 1 || pageNum > totalPages) return null;
              
              return (
                <button
                  key={pageNum}
                  onClick={() => handlePageChange(pageNum)}
                  className={`page-btn ${
                    pageNum === currentFilters.page ? 'active' : ''
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
          </div>
          
          <span className="page-info">
            Page {currentFilters.page} of {totalPages}
          </span>
          
          <button 
            disabled={currentFilters.page === totalPages}
            onClick={() => handlePageChange(currentFilters.page + 1)}
            className="pagination-btn"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductList;
```

---

## สรุปสำหรับการสอบ Final - React Router TypeScript

### 🎯 หัวข้อสำคัญสำหรับสอบ

#### 1. React Router v6 Core Concepts
- **BrowserRouter**: Provider สำหรับ routing system
- **Routes & Route**: กำหนด path และ component mapping
- **Link & NavLink**: Navigation components (NavLink มี active state)
- **useNavigate**: Hook สำหรับ programmatic navigation
- **useLocation**: Hook สำหรับดึง current location
- **useParams**: Hook สำหรับดึง URL parameters

#### 2. TypeScript Integration Patterns
```tsx
// Interface สำหรับ URL parameters
interface ProductParams extends Params {
  id: string;
}

// Navigation with type safety
const navigate = useNavigate();
const { id } = useParams<ProductParams>();
```

#### 3. Protected Routes Pattern
```tsx
<Route path="/admin/*" element={
  <ProtectedRoute requireRole="admin">
    <AdminDashboard />
  </ProtectedRoute>
} />
```

#### 4. Nested Routing Structure
```tsx
// Parent Route with wildcard
<Route path="/dashboard/*" element={<DashboardRoutes />} />

// Child Routes Component
const DashboardRoutes = () => (
  <Routes>
    <Route index element={<DashboardHome />} />
    <Route path="analytics" element={<Analytics />} />
  </Routes>
);
```

#### 5. URL State Management
```tsx
const [searchParams, setSearchParams] = useSearchParams();

// อ่าน query parameters
const category = searchParams.get('category');
const page = parseInt(searchParams.get('page') || '1');

// Update query parameters
const updateParams = (key: string, value: string) => {
  const params = new URLSearchParams(searchParams);
  params.set(key, value);
  setSearchParams(params);
};
```

### 📋 Checklist สำหรับสอบ

#### Navigation Hooks (สำคัญมาก)
- [ ] `useNavigate()` - สำหรับ programmatic navigation
- [ ] `useLocation()` - ดึงข้อมูล current path และ state
- [ ] `useParams()` - ดึง URL parameters
- [ ] `useSearchParams()` - จัดการ query parameters

#### Component Patterns (ต้องรู้)
- [ ] Layout wrapper component
- [ ] Protected route implementation
- [ ] Breadcrumb navigation
- [ ] Dynamic menu generation
- [ ] Error boundaries และ fallback UI

#### TypeScript Essentials (จำเป็น)
- [ ] Interface definitions สำหรับ props และ state
- [ ] Type safety สำหรับ navigation parameters
- [ ] Generic types สำหรับ API responses
- [ ] Proper error handling types

### ⚠️ ข้อผิดพลาดที่พบบ่อยในสอบ

1. **ไม่ใส่ BrowserRouter wrapper**
   ```tsx
   // ❌ Wrong
   <Routes>...</Routes>
   
   // ✅ Correct  
   <BrowserRouter>
     <Routes>...</Routes>
   </BrowserRouter>
   ```

2. **ใช้ Routes แทน Route**
   ```tsx
   // ❌ Wrong
   <Routes path="/about" element={<About />} />
   
   // ✅ Correct
   <Route path="/about" element={<About />} />
   ```

3. **ลืม type parameters ใน useParams**
   ```tsx
   // ❌ Wrong
   const { id } = useParams();
   
   // ✅ Correct
   const { id } = useParams<{ id: string }>();
   ```

4. **ไม่ handle loading และ error states**
   ```tsx
   // ❌ Wrong - ไม่มี error handling
   const fetchData = async () => {
     const response = await fetch('/api/data');
     const data = await response.json();
     setData(data);
   };
   
   // ✅ Correct - มี complete error handling
   const fetchData = async () => {
     try {
       setLoading(true);
       const response = await fetch('/api/data');
       if (!response.ok) throw new Error('Fetch failed');
       const data = await response.json();
       setData(data);
     } catch (error) {
       setError(error.message);
     } finally {
       setLoading(false);
     }
   };
   ```

### 🔥 เทคนิคขั้นสูงที่อาจออกสอบ

#### 1. Dynamic Route Loading
```tsx
const LazyComponent = React.lazy(() => import('./Component'));

<Route path="/lazy" element={
  <Suspense fallback={<Loading />}>
    <LazyComponent />
  </Suspense>
} />
```

#### 2. Route Guards with Multiple Conditions
```tsx
interface RouteGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  requireRole?: string[];
  requirePermission?: string;
}
```

#### 3. URL State Synchronization
```tsx
// Sync component state with URL
const [filters, setFilters] = useState(() => ({
  category: searchParams.get('category') || '',
  search: searchParams.get('search') || ''
}));

useEffect(() => {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.set(key, value);
  });
  setSearchParams(params);
}, [filters]);
```

### 📚 สิ่งที่ต้องจำให้ขึ้นใจ

1. **Router Setup Flow**: BrowserRouter → Routes → Route
2. **Navigation Methods**: Link (declarative) vs useNavigate (programmatic)
3. **State Passing**: การส่ง state ผ่าน navigation
4. **Error Handling**: 404 pages, protected route access denied
5. **TypeScript Types**: Params, SearchParams, LocationState

### 🎓 Tips สำหรับสอบ

1. **อ่านโจทย์ให้ดี** - ดูว่าต้องการ TypeScript หรือ JavaScript
2. **เริ่มจาก Router Setup** - ตั้ง BrowserRouter ก่อนเสมอ
3. **ใส่ Type Definitions** - TypeScript ต้องมี interface ครบ
4. **Handle Edge Cases** - loading, error, empty states
5. **Test Navigation** - ตรวจสอบว่า link และ navigation ทำงานถูกต้อง

**Good luck กับการสอบ Final! 🚀**
          </span>
          
          <button 
            disabled={currentFilters.page >= totalPages}
            onClick={() => handlePageChange(currentFilters.page + 1)}
            className="pagination-btn"
          >
            Next →
          </button>
        </div>
      )}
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