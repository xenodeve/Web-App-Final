import React, { useState, useEffect } from 'react';

const TodoApp = ({ maxTodos = 10, allowEdit = true }) => {
  // State management
  const [todos, setTodos] = useState([
    {
      id: 1,
      text: 'เรียน React Props และ State',
      completed: false,
      createdAt: new Date().toLocaleString('th-TH')
    },
    {
      id: 2,
      text: 'ทำแบบฝึกหัดสอบปลายภาค',
      completed: true,
      createdAt: new Date().toLocaleString('th-TH')
    }
  ]);
  
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all'); // all, completed, pending
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  // Effect to save to localStorage
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      try {
        setTodos(JSON.parse(savedTodos));
      } catch (error) {
        console.error('Error loading todos:', error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Event handlers
  const addTodo = () => {
    if (!inputValue.trim()) return;
    
    if (todos.length >= maxTodos) {
      alert(`สามารถเพิ่ม Todo ได้สูงสุด ${maxTodos} รายการ`);
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: inputValue.trim(),
      completed: false,
      createdAt: new Date().toLocaleString('th-TH')
    };

    setTodos(prevTodos => [...prevTodos, newTodo]);
    setInputValue('');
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
    if (window.confirm('คุณต้องการลบ Todo นี้หรือไม่?')) {
      setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
    }
  };

  const startEdit = (id, text) => {
    if (!allowEdit) return;
    setEditingId(id);
    setEditingText(text);
  };

  const saveEdit = (id) => {
    if (!editingText.trim()) return;

    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id 
          ? { ...todo, text: editingText.trim() }
          : todo
      )
    );
    
    setEditingId(null);
    setEditingText('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText('');
  };

  const clearCompleted = () => {
    if (window.confirm('คุณต้องการลบ Todo ที่เสร็จแล้วทั้งหมดหรือไม่?')) {
      setTodos(prevTodos => prevTodos.filter(todo => !todo.completed));
    }
  };

  // Filter todos based on current filter
  const filteredTodos = todos.filter(todo => {
    if (filter === 'completed') return todo.completed;
    if (filter === 'pending') return !todo.completed;
    return true;
  });

  // Calculate statistics
  const stats = {
    total: todos.length,
    completed: todos.filter(todo => todo.completed).length,
    pending: todos.filter(todo => !todo.completed).length
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  const handleEditKeyPress = (e, id) => {
    if (e.key === 'Enter') {
      saveEdit(id);
    } else if (e.key === 'Escape') {
      cancelEdit();
    }
  };

  return (
    <div className="todo-app">
      <h3>📝 Todo Application</h3>
      
      {/* Add Todo Form */}
      <div className="todo-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={`เพิ่ม Todo ใหม่... (${todos.length}/${maxTodos})`}
          className="todo-input"
          maxLength={100}
        />
        <button 
          onClick={addTodo}
          className="btn btn-primary"
          disabled={!inputValue.trim() || todos.length >= maxTodos}
        >
          เพิ่ม
        </button>
      </div>

      {/* Statistics */}
      <div className="todo-stats">
        <div className="stat-item">
          <div className="stat-number">{stats.total}</div>
          <div className="stat-label">ทั้งหมด</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">{stats.pending}</div>
          <div className="stat-label">ยังไม่เสร็จ</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">{stats.completed}</div>
          <div className="stat-label">เสร็จแล้ว</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">{maxTodos - todos.length}</div>
          <div className="stat-label">เหลือ</div>
        </div>
      </div>

      {/* Filters */}
      <div className="todo-filters">
        {['all', 'pending', 'completed'].map(filterType => (
          <button
            key={filterType}
            onClick={() => setFilter(filterType)}
            className={`filter-btn ${filter === filterType ? 'active' : ''}`}
          >
            {filterType === 'all' && 'ทั้งหมด'}
            {filterType === 'pending' && `ยังไม่เสร็จ (${stats.pending})`}
            {filterType === 'completed' && `เสร็จแล้ว (${stats.completed})`}
          </button>
        ))}
        
        {stats.completed > 0 && (
          <button 
            onClick={clearCompleted}
            className="btn btn-secondary"
            style={{ marginLeft: '10px' }}
          >
            ลบที่เสร็จแล้ว
          </button>
        )}
      </div>

      {/* Todo List */}
      <div className="todo-list">
        {filteredTodos.length === 0 ? (
          <div className="empty-state">
            {filter === 'all' && '📭 ยังไม่มี Todo'}
            {filter === 'pending' && '🎉 เสร็จหมดแล้ว!'}
            {filter === 'completed' && '⏳ ยังไม่มีที่เสร็จ'}
          </div>
        ) : (
          filteredTodos.map(todo => (
            <div 
              key={todo.id}
              className={`todo-item ${todo.completed ? 'completed' : ''}`}
            >
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                className="todo-checkbox"
              />
              
              {editingId === todo.id ? (
                <div style={{ flex: 1, display: 'flex', gap: '10px' }}>
                  <input
                    type="text"
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    onKeyPress={(e) => handleEditKeyPress(e, todo.id)}
                    className="todo-input"
                    autoFocus
                  />
                  <button 
                    onClick={() => saveEdit(todo.id)}
                    className="btn btn-success"
                    style={{ padding: '5px 10px', fontSize: '12px' }}
                  >
                    ✓
                  </button>
                  <button 
                    onClick={cancelEdit}
                    className="btn btn-secondary"
                    style={{ padding: '5px 10px', fontSize: '12px' }}
                  >
                    ✗
                  </button>
                </div>
              ) : (
                <>
                  <span 
                    className="todo-text"
                    onClick={() => allowEdit && startEdit(todo.id, todo.text)}
                    style={{ 
                      cursor: allowEdit ? 'pointer' : 'default',
                      title: allowEdit ? 'คลิกเพื่อแก้ไข' : ''
                    }}
                  >
                    {todo.text}
                  </span>
                  
                  <span className="todo-date">
                    {todo.createdAt}
                  </span>
                  
                  <button 
                    onClick={() => deleteTodo(todo.id)}
                    className="todo-delete"
                  >
                    🗑️
                  </button>
                </>
              )}
            </div>
          ))
        )}
      </div>

      {/* Progress Bar */}
      {todos.length > 0 && (
        <div style={{
          marginTop: '20px',
          padding: '15px',
          backgroundColor: '#f8f9fa',
          borderRadius: '10px',
          textAlign: 'center'
        }}>
          <div>ความคืบหน้า: {stats.completed}/{stats.total} ({Math.round((stats.completed / stats.total) * 100)}%)</div>
          <div style={{
            width: '100%',
            height: '10px',
            backgroundColor: '#e2e8f0',
            borderRadius: '5px',
            marginTop: '10px',
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${(stats.completed / stats.total) * 100}%`,
              height: '100%',
              backgroundColor: '#667eea',
              borderRadius: '5px',
              transition: 'width 0.3s ease'
            }} />
          </div>
        </div>
      )}
    </div>
  );
};

export default TodoApp;