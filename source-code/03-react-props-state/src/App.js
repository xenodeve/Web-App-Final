import React from 'react';
import Counter from './components/Counter';
import TodoApp from './components/TodoApp';
import UserProfile from './components/UserProfile';
import ProductCard from './components/ProductCard';
import ClassComponentExample from './components/ClassComponentExample';
import './App.css';

function App() {
  // Sample data for components
  const sampleProducts = [
    {
      id: 1,
      name: 'iPhone 15 Pro',
      price: 45900,
      description: 'มือถือที่ทรงพลังที่สุดจาก Apple',
      image: '/api/placeholder/300/200',
      discount: 10
    },
    {
      id: 2,
      name: 'MacBook Air M2',
      price: 42900,
      description: 'แล็ปท็อปที่บางเบาและประหยัดแบตเตอรี่',
      image: '/api/placeholder/300/200',
      discount: 0
    },
    {
      id: 3,
      name: 'AirPods Pro',
      price: 8900,
      description: 'หูฟังไร้สายพร้อม Active Noise Cancellation',
      image: '/api/placeholder/300/200',
      discount: 15
    }
  ];

  const handleAddToCart = (product) => {
    alert(`เพิ่ม ${product.name} ลงในตะกร้าแล้ว!`);
    console.log('Added to cart:', product);
  };

  const handleUserSave = (userData) => {
    console.log('User data saved:', userData);
    alert(`บันทึกข้อมูลของ ${userData.name} เรียบร้อย!`);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">🎯 React Props และ State Examples</h1>
        <p className="app-subtitle">
          ตัวอย่างการใช้งาน Props, State, และ Component Communication
        </p>
      </header>

      <div className="examples-grid">
        {/* Counter Example - Functional Component */}
        <section className="example-section">
          <h2 className="section-title">📊 Counter (Functional Component)</h2>
          <Counter 
            initialValue={0}
            step={1}
            maxValue={100}
            minValue={-50}
          />
        </section>

        {/* Todo App Example */}
        <section className="example-section">
          <h2 className="section-title">✅ Todo Application</h2>
          <TodoApp 
            maxTodos={10}
            allowEdit={true}
          />
        </section>

        {/* User Profile Example */}
        <section className="example-section">
          <h2 className="section-title">👤 User Profile</h2>
          <UserProfile 
            initialName="John Doe"
            initialEmail="john@example.com"
            initialAge={25}
            theme="modern"
            showAge={true}
            onSave={handleUserSave}
          />
        </section>

        {/* Class Component Example */}
        <section className="example-section">
          <h2 className="section-title">🏗️ Class Component Example</h2>
          <ClassComponentExample 
            title="Class Component Demo"
            initialCount={5}
          />
        </section>
      </div>

      {/* Product Cards Example */}
      <section className="example-section">
        <h2 className="section-title">🛍️ Product Cards (Props Demo)</h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '20px' 
        }}>
          {sampleProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              showPrice={true}
              currency="฿"
              discount={product.discount}
              theme="modern"
            />
          ))}
        </div>
      </section>

      <footer style={{ 
        textAlign: 'center', 
        color: 'white', 
        marginTop: '40px',
        padding: '20px'
      }}>
        <p>🎓 Web Application Final Exam Examples</p>
        <p>React Props, State และ Component Communication</p>
      </footer>
    </div>
  );
}

export default App;