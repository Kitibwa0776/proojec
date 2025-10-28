import React from 'react';

function TestComponent() {
  return (
    <div style={{ 
      height: '100vh', 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center',
      flexDirection: 'column',
      background: '#f0f2f5'
    }}>
      <h1 style={{ color: '#1a1a1a', marginBottom: '1rem' }}>React is Working!</h1>
      <p style={{ color: '#666' }}>If you can see this, the setup is correct.</p>
    </div>
  );
}

export default TestComponent;