import React  from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';

function Home() {
  return (
    <div style={{ padding: '40px' }}>
      <h1>Welcome to BusGo 🚌</h1>
      <p>Book bus tickets easily and fast.</p>
    </div>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/routes" element={<div>Routes Page</div>} />
        <Route path="/operators" element={<div>Operators Page</div>} />
        <Route path="/help" element={<div>Help Page</div>} />
        <Route path="/login" element={<div>Login Page</div>} />
      </Routes>
    </>
  );
}

export default App;