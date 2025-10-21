import React, { Component } from 'react';

// Class Component Example - Traditional React approach
class ClassComponentExample extends Component {
  constructor(props) {
    super(props);
    
    // Initialize state
    this.state = {
      counter: 0,
      message: 'Hello from Class Component!',
      users: [],
      loading: false,
      error: null,
      formData: {
        name: '',
        email: ''
      }
    };

    // Bind event handlers
    this.handleIncrement = this.handleIncrement.bind(this);
    this.handleDecrement = this.handleDecrement.bind(this);
    this.handleInputChange = this.handleInputChange.bind(this);
    this.handleFormSubmit = this.handleFormSubmit.bind(this);
  }

  // Lifecycle method - componentDidMount
  componentDidMount() {
    console.log('ClassComponentExample mounted');
    this.loadInitialData();
  }

  // Lifecycle method - componentDidUpdate
  componentDidUpdate(prevProps, prevState) {
    if (prevState.counter !== this.state.counter) {
      console.log(`Counter updated: ${prevState.counter} -> ${this.state.counter}`);
      
      // Update message based on counter value
      if (this.state.counter === 10) {
        this.setState({
          message: 'You reached 10! Great job! 🎉'
        });
      } else if (this.state.counter === 0) {
        this.setState({
          message: 'Back to zero!'
        });
      }
    }
  }

  // Lifecycle method - componentWillUnmount
  componentWillUnmount() {
    console.log('ClassComponentExample unmounting');
  }

  // Load initial data
  loadInitialData = () => {
    this.setState({ loading: true, error: null });
    
    // Simulate API call with setTimeout
    setTimeout(() => {
      const mockUsers = [
        { id: 1, name: 'John Doe', email: 'john@example.com' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com' }
      ];
      
      this.setState({
        users: mockUsers,
        loading: false
      });
    }, 1000);
  };

  // Event handlers
  handleIncrement() {
    this.setState(prevState => ({
      counter: prevState.counter + 1
    }));
  }

  handleDecrement() {
    this.setState(prevState => ({
      counter: Math.max(0, prevState.counter - 1)
    }));
  }

  handleInputChange(event) {
    const { name, value } = event.target;
    this.setState(prevState => ({
      formData: {
        ...prevState.formData,
        [name]: value
      }
    }));
  }

  handleFormSubmit(event) {
    event.preventDefault();
    const { formData } = this.state;
    
    if (formData.name && formData.email) {
      const newUser = {
        id: Date.now(),
        name: formData.name,
        email: formData.email
      };

      this.setState(prevState => ({
        users: [...prevState.users, newUser],
        formData: { name: '', email: '' },
        message: `Added ${newUser.name} successfully! 👍`
      }));
    }
  }

  // Delete user method
  handleDeleteUser = (userId) => {
    this.setState(prevState => ({
      users: prevState.users.filter(user => user.id !== userId),
      message: 'User deleted!'
    }));
  }

  // Reset all method
  handleReset = () => {
    this.setState({
      counter: 0,
      message: 'Everything reset!',
      formData: { name: '', email: '' }
    });
  }

  render() {
    const { counter, message, users, loading, formData } = this.state;
    const { title } = this.props;

    return (
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        padding: '20px',
        fontFamily: 'Arial, sans-serif'
      }}>
        <h2 style={{ 
          textAlign: 'center', 
          color: '#333',
          marginBottom: '30px' 
        }}>
          📚 {title || 'Class Component Example'}
        </h2>

        {/* Counter Section */}
        <div style={{
          backgroundColor: '#f8f9fa',
          padding: '20px',
          borderRadius: '10px',
          marginBottom: '20px'
        }}>
          <h3>🔢 Counter: {counter}</h3>
          <p style={{ color: '#666' }}>{message}</p>
          
          <div style={{ marginTop: '15px' }}>
            <button 
              onClick={this.handleDecrement}
              style={{
                backgroundColor: '#ff6b6b',
                color: 'white',
                border: 'none',
                padding: '10px 15px',
                borderRadius: '5px',
                marginRight: '10px',
                cursor: 'pointer'
              }}
            >
              ➖ Decrease
            </button>
            
            <button 
              onClick={this.handleIncrement}
              style={{
                backgroundColor: '#51cf66',
                color: 'white',
                border: 'none',
                padding: '10px 15px',
                borderRadius: '5px',
                cursor: 'pointer'
              }}
            >
              ➕ Increase
            </button>
          </div>
        </div>

        {/* Form Section */}
        <div style={{
          backgroundColor: '#e3f2fd',
          padding: '20px',
          borderRadius: '10px',
          marginBottom: '20px'
        }}>
          <h3>👤 Add New User</h3>
          <form onSubmit={this.handleFormSubmit}>
            <div style={{ marginBottom: '15px' }}>
              <input
                type="text"
                name="name"
                placeholder="Enter name"
                value={formData.name}
                onChange={this.handleInputChange}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '5px',
                  marginBottom: '10px'
                }}
              />
              <input
                type="email"
                name="email"
                placeholder="Enter email"
                value={formData.email}
                onChange={this.handleInputChange}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '5px'
                }}
              />
            </div>
            
            <button 
              type="submit"
              style={{
                backgroundColor: '#2196f3',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '5px',
                cursor: 'pointer'
              }}
            >
              ➕ Add User
            </button>
          </form>
        </div>

        {/* Users List Section */}
        <div style={{
          backgroundColor: '#f3e5f5',
          padding: '20px',
          borderRadius: '10px',
          marginBottom: '20px'
        }}>
          <h3>👥 Users List ({users.length})</h3>
          
          {loading ? (
            <p>Loading users... ⏳</p>
          ) : (
            <div>
              {users.map(user => (
                <div 
                  key={user.id}
                  style={{
                    backgroundColor: 'white',
                    padding: '10px',
                    marginBottom: '10px',
                    borderRadius: '5px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div>
                    <strong>{user.name}</strong>
                    <br />
                    <small style={{ color: '#666' }}>{user.email}</small>
                  </div>
                  <button 
                    onClick={() => this.handleDeleteUser(user.id)}
                    style={{
                      backgroundColor: '#f44336',
                      color: 'white',
                      border: 'none',
                      padding: '5px 10px',
                      borderRadius: '3px',
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}
                  >
                    🗑️ Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Actions Section */}
        <div style={{ textAlign: 'center' }}>
          <button 
            onClick={this.handleReset}
            style={{
              backgroundColor: '#9c27b0',
              color: 'white',
              border: 'none',
              padding: '15px 30px',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            🔄 Reset All
          </button>
        </div>

        {/* Component Info */}
        <div style={{
          marginTop: '30px',
          padding: '15px',
          backgroundColor: '#fff3e0',
          borderRadius: '10px',
          fontSize: '14px',
          color: '#666'
        }}>
          <h4>📋 Class Component Features:</h4>
          <ul>
            <li>✅ Constructor with initial state</li>
            <li>✅ Lifecycle methods (mount, update, unmount)</li>
            <li>✅ Event handler binding</li>
            <li>✅ State management with setState</li>
            <li>✅ Props handling</li>
            <li>✅ Conditional rendering</li>
            <li>✅ List rendering with keys</li>
          </ul>
        </div>
      </div>
    );
  }
}

export default ClassComponentExample;