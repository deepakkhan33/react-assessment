import React, { useState } from 'react';
import '../style/Counter.css'; 

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-container">
      <h2>Counter</h2>
      <div className="counter-display">{count}</div>
      <div className="button-group">
        <button className="btn increment" onClick={() => setCount(count + 1)}>➕ Increment</button>
        <button className="btn decrement" onClick={() => setCount(count - 1)}>➖ Decrement</button>
        <button className="btn reset" onClick={() => setCount(0)}>🔄 Reset</button>
      </div>
    </div>
  );
};

export default Counter;
