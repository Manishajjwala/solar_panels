import React from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-brand-blue-50 text-brand-blue-900 flex flex-col font-sans">
      {/* 1. Global Navigation Header */}
      <Navbar />

      {/* 2. Main Page Sections */}
      <main className="flex-grow">
        <Home />
      </main>

      {/* 3. Global Footer */}
      <Footer />
    </div>
  );
}

export default App;
