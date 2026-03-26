import React, { useState } from 'react';
import { Button } from '../Button/Button';

export const Counter = ({ initialValue = 0, min = -Infinity, max = Infinity }) => {
  const [count, setCount] = useState(initialValue);
  const [history, setHistory] = useState([]);

  const increment = () => {
    if (count < max) {
      const newCount = count + 1;
      setCount(newCount);
      setHistory(prev => [...prev, { value: newCount, action: 'increment', timestamp: new Date() }]);
    }
  };

  const decrement = () => {
    if (count > min) {
      const newCount = count - 1;
      setCount(newCount);
      setHistory(prev => [...prev, { value: newCount, action: 'decrement', timestamp: new Date() }]);
    }
  };

  const reset = () => {
    setCount(initialValue);
    setHistory(prev => [...prev, { value: initialValue, action: 'reset', timestamp: new Date() }]);
  };

  return (
    <div className="p-6 border rounded-lg shadow-sm bg-white" data-testid="counter">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Counter</h2>
      
      <div className="text-center mb-6">
        <div 
          className="text-6xl font-bold text-blue-600 mb-2" 
          data-testid="count-display"
        >
          {count}
        </div>
        <p className="text-sm text-gray-500">
          Range: {min === -Infinity ? '-∞' : min} to {max === Infinity ? '∞' : max}
        </p>
      </div>
      
      <div className="flex gap-2 justify-center mb-6">
        <Button 
          onClick={decrement} 
          variant="secondary"
          disabled={count <= min}
          size="sm"
        >
          − Decrement
        </Button>
        <Button 
          onClick={increment} 
          variant="primary"
          disabled={count >= max}
          size="sm"
        >
          Increment +
        </Button>
        <Button 
          onClick={reset} 
          variant="danger"
          size="sm"
        >
          Reset
        </Button>
      </div>

      {history.length > 0 && (
        <div className="mt-4 pt-4 border-t">
          <h3 className="text-sm font-semibold text-gray-600 mb-2">History</h3>
          <div className="text-xs text-gray-500 space-y-1 max-h-32 overflow-y-auto">
            {history.slice(-5).map((item, idx) => (
              <div key={idx} data-testid="history-item">
                {item.action}: {item.value}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};