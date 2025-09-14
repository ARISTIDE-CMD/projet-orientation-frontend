import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import SchoolDetail from './components/SchoolDetail';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1"> {/* ← Ceci est crucial */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/school/:id" element={<SchoolDetail />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;