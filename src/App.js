// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import TracksPage from './pages/TracksPage';
import TimelinePage from './pages/TimelinePage';
import PrizesPage from './pages/PrizesPage';
import FAQPage from './pages/FAQPage';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/tracks" element={<TracksPage />} />
          <Route path="/timeline" element={<TimelinePage />} />
          <Route path="/prizes" element={<PrizesPage />} />
          <Route path="/faq" element={<FAQPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;