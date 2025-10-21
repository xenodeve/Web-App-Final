import React, { useState, useEffect } from 'react';

// Functional Component with Props and State
const Counter = ({ 
  initialValue = 0, 
  step = 1, 
  maxValue = 100, 
  minValue = 0 
}) => {
  // State hooks
  const [count, setCount] = useState(initialValue);
  const [history, setHistory] = useState([]);
  const [customStep, setCustomStep] = useState(step);

  // Effect hook - runs when count changes
  useEffect(() => {
    console.log(`Counter updated: ${count}`);
    
    // Add to history
    setHistory(prev => [...prev, {
      value: count,
      timestamp: new Date().toLocaleTimeString('th-TH'),
      action: 'updated'
    }].slice(-5)); // Keep only last 5 entries
  }, [count]);

  // Event handlers
  const increment = () => {
    if (count < maxValue) {
      setCount(prev => prev + customStep);
    }
  };

  const decrement = () => {
    if (count > minValue) {
      setCount(prev => prev - customStep);
    }
  };

  const reset = () => {
    setCount(initialValue);
    setHistory([]);
  };

  const setToMax = () => {
    setCount(maxValue);
  };

  const setToMin = () => {
    setCount(minValue);
  };

  const handleCustomStepChange = (e) => {
    const newStep = parseInt(e.target.value) || 1;
    setCustomStep(newStep);
  };

  // Calculate progress percentage
  const progress = ((count - minValue) / (maxValue - minValue)) * 100;

  return (
    <div className="counter">
      <h3>🔢 Counter Component</h3>
      
      {/* Progress Bar */}
      <div style={{
        width: '100%',
        height: '10px',
        backgroundColor: 'rgba(255,255,255,0.3)',
        borderRadius: '5px',
        marginBottom: '20px',
        overflow: 'hidden'
      }}>
        <div style={{
          width: `${progress}%`,
          height: '100%',
          backgroundColor: '#fff',
          borderRadius: '5px',
          transition: 'width 0.3s ease'
        }} />
      </div>

      {/* Count Display */}
      <div className="count-display">
        {count}
      </div>

      {/* Step Control */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ marginRight: '10px' }}>ขั้นตอน:</label>
        <input
          type="number"
          value={customStep}
          onChange={handleCustomStepChange}
          style={{
            padding: '5px 10px',
            borderRadius: '5px',
            border: 'none',
            width: '80px'
          }}
          min="1"
        />
      </div>

      {/* Controls */}
      <div className="counter-controls">
        <button 
          className="btn btn-secondary"
          onClick={decrement}
          disabled={count <= minValue}
        >
          -{customStep}
        </button>
        
        <button 
          className="btn btn-primary"
          onClick={increment}
          disabled={count >= maxValue}
        >
          +{customStep}
        </button>
        
        <button 
          className="btn btn-success"
          onClick={reset}
        >
          รีเซ็ต
        </button>
        
        <button 
          className="btn btn-secondary"
          onClick={setToMin}
          disabled={count === minValue}
        >
          ค่าต่ำสุด
        </button>
        
        <button 
          className="btn btn-secondary"
          onClick={setToMax}
          disabled={count === maxValue}
        >
          ค่าสูงสุด
        </button>
      </div>

      {/* Info Display */}
      <div style={{ 
        marginTop: '20px', 
        fontSize: '14px', 
        opacity: '0.9' 
      }}>
        <div>ช่วงค่า: {minValue} - {maxValue}</div>
        <div>ความคืบหน้า: {progress.toFixed(1)}%</div>
        <div>ขั้นตอนปัจจุบัน: {customStep}</div>
      </div>

      {/* History */}
      {history.length > 0 && (
        <div style={{ 
          marginTop: '20px', 
          padding: '15px',
          backgroundColor: 'rgba(255,255,255,0.2)',
          borderRadius: '10px'
        }}>
          <h4>📈 ประวัติล่าสุด:</h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {history.map((entry, index) => (
              <li key={index} style={{ 
                padding: '5px 0',
                borderBottom: index < history.length - 1 ? '1px solid rgba(255,255,255,0.2)' : 'none'
              }}>
                {entry.timestamp}: {entry.value}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Counter;