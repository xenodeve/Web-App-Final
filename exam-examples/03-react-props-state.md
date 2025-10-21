# React Props และ State Examples

## แผนผังแนวคิด React Components

```
App Component (Parent)
├── Props ──────────────────────┐
│                              │
├── Child Component A          │
│   ├── Local State            │
│   └── Event Handlers         │
│                              │
└── Child Component B          │
    ├── Receives Props ◄───────┘
    ├── Local State
    └── Can send data back via callbacks
```

## 1. Class Component Example

```jsx
// ClassComponentExample.jsx
import React, { Component } from 'react';

class UserProfile extends Component {
  constructor(props) {
    super(props);
    
    // State initialization
    this.state = {
      isEditing: false,
      userInfo: {
        name: this.props.initialName || '',
        email: this.props.initialEmail || '',
        age: this.props.initialAge || 0
      },
      errors: {}
    };
  }

  // Event handlers
  handleEditToggle = () => {
    this.setState(prevState => ({
      isEditing: !prevState.isEditing
    }));
  };

  handleInputChange = (event) => {
    const { name, value } = event.target;
    
    this.setState(prevState => ({
      userInfo: {
        ...prevState.userInfo,
        [name]: value
      }
    }));
  };

  handleSave = () => {
    const { userInfo } = this.state;
    const errors = this.validateForm(userInfo);
    
    if (Object.keys(errors).length === 0) {
      // Call parent callback function
      if (this.props.onSave) {
        this.props.onSave(userInfo);
      }
      
      this.setState({ 
        isEditing: false,
        errors: {} 
      });
    } else {
      this.setState({ errors });
    }
  };

  validateForm = (data) => {
    const errors = {};
    
    if (!data.name.trim()) {
      errors.name = 'Name is required';
    }
    
    if (!data.email.includes('@')) {
      errors.email = 'Valid email is required';
    }
    
    if (data.age < 0 || data.age > 150) {
      errors.age = 'Age must be between 0-150';
    }
    
    return errors;
  };

  render() {
    const { isEditing, userInfo, errors } = this.state;
    const { theme, showAge } = this.props;

    return (
      <div className={`user-profile ${theme}`}>
        <h2>User Profile</h2>
        
        {isEditing ? (
          <div className="edit-form">
            <div>
              <label>Name:</label>
              <input
                type="text"
                name="name"
                value={userInfo.name}
                onChange={this.handleInputChange}
              />
              {errors.name && <span className="error">{errors.name}</span>}
            </div>
            
            <div>
              <label>Email:</label>
              <input
                type="email"
                name="email"
                value={userInfo.email}
                onChange={this.handleInputChange}
              />
              {errors.email && <span className="error">{errors.email}</span>}
            </div>
            
            {showAge && (
              <div>
                <label>Age:</label>
                <input
                  type="number"
                  name="age"
                  value={userInfo.age}
                  onChange={this.handleInputChange}
                />
                {errors.age && <span className="error">{errors.age}</span>}
              </div>
            )}
            
            <button onClick={this.handleSave}>Save</button>
            <button onClick={this.handleEditToggle}>Cancel</button>
          </div>
        ) : (
          <div className="view-mode">
            <p><strong>Name:</strong> {userInfo.name}</p>
            <p><strong>Email:</strong> {userInfo.email}</p>
            {showAge && <p><strong>Age:</strong> {userInfo.age}</p>}
            
            <button onClick={this.handleEditToggle}>Edit</button>
          </div>
        )}
      </div>
    );
  }
}

export default UserProfile;
```

## 2. Functional Component with Hooks

```jsx
// FunctionalComponentExample.jsx
import React, { useState, useEffect } from 'react';

const TodoApp = ({ initialTodos = [], maxTodos = 10 }) => {
  // State hooks
  const [todos, setTodos] = useState(initialTodos);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all'); // all, completed, pending
  const [loading, setLoading] = useState(false);

  // Effect hooks
  useEffect(() => {
    console.log('Component mounted or todos changed');
    
    // Cleanup function
    return () => {
      console.log('Cleanup before next effect or unmount');
    };
  }, [todos]); // Dependency array

  // Event handlers
  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };

  const addTodo = () => {
    if (inputValue.trim() && todos.length < maxTodos) {
      const newTodo = {
        id: Date.now(),
        text: inputValue.trim(),
        completed: false,
        createdAt: new Date().toLocaleString()
      };
      
      setTodos(prevTodos => [...prevTodos, newTodo]);
      setInputValue('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id 
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(prevTodos => prevTodos.filter(todo => !todo.completed));
  };

  // Computed values
  const filteredTodos = todos.filter(todo => {
    if (filter === 'completed') return todo.completed;
    if (filter === 'pending') return !todo.completed;
    return true;
  });

  const completedCount = todos.filter(todo => todo.completed).length;
  const pendingCount = todos.length - completedCount;

  return (
    <div className="todo-app">
      <h1>Todo Application</h1>
      
      {/* Statistics */}
      <div className="stats">
        <span>Total: {todos.length}</span>
        <span>Completed: {completedCount}</span>
        <span>Pending: {pendingCount}</span>
      </div>

      {/* Add Todo Form */}
      <div className="add-todo">
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Enter new todo..."
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
        />
        <button 
          onClick={addTodo}
          disabled={!inputValue.trim() || todos.length >= maxTodos}
        >
          Add Todo
        </button>
      </div>

      {/* Filter Buttons */}
      <div className="filters">
        <button 
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button 
          className={filter === 'pending' ? 'active' : ''}
          onClick={() => setFilter('pending')}
        >
          Pending ({pendingCount})
        </button>
        <button 
          className={filter === 'completed' ? 'active' : ''}
          onClick={() => setFilter('completed')}
        >
          Completed ({completedCount})
        </button>
      </div>

      {/* Todo List */}
      <div className="todo-list">
        {filteredTodos.length === 0 ? (
          <p>No todos found.</p>
        ) : (
          filteredTodos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))
        )}
      </div>

      {/* Clear Completed Button */}
      {completedCount > 0 && (
        <button 
          className="clear-completed"
          onClick={clearCompleted}
        >
          Clear Completed ({completedCount})
        </button>
      )}
    </div>
  );
};

// Child Component
const TodoItem = ({ todo, onToggle, onDelete }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`todo-item ${todo.completed ? 'completed' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      
      <span className="todo-text">{todo.text}</span>
      <span className="todo-date">{todo.createdAt}</span>
      
      {isHovered && (
        <button 
          className="delete-btn"
          onClick={() => onDelete(todo.id)}
        >
          Delete
        </button>
      )}
    </div>
  );
};

export default TodoApp;
```

## 3. Props Types และ Default Props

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