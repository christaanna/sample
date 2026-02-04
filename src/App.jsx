import { useState } from 'react';
import './App.css';
import ChatWidget from './components/ChatWidget';

function App() {
  return (
    <div className="app-container">
      <div style={{ textAlign: 'center', opacity: 0.5 }}>
        <h1>Vorcas Tech Lab</h1>
        <p>Premium Technology Services</p>
      </div>
      
      {/* The Chat Widget is the main deliverable */}
      <ChatWidget />
    </div>
  );
}

export default App;
