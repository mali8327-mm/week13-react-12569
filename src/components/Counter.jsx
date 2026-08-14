import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  const buttonStyle = {
              padding: '8px 16px', 
              fontSize: '16px',
              borderRadius: '6px',
              color: '#ffffff',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 'bold'
  };

  return (
    <div style={{ textAlign: 'center',padding: '10px' }}>
      <h1>จำนวนปัจจุบัน: {count} </h1>
      <button onClick={() => setCount(count - 1)}
            style={{ 
              ...buttonStyle,
              backgroundColor: '#dc3545',
            }}
        >
        ลดลง(-)
      </button>
      <button onClick={() => setCount(0)}
       style={{
         ...buttonStyle,
         backgroundColor: '#ffc107',
       }}
      >
        Reset
      </button>
      <button onClick={() => setCount(count + 1)} 
      style={{
         ...buttonStyle, 
         backgroundColor: '#28a745' 
         }}
         >
        เพิ่มขึ้น(+)
      </button>
    </div>
  );
};

export default Counter;