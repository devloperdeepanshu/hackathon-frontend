// src/components/Navbar.js
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  function isActive(path) {
    return location.pathname === path;
  }

  function toggleMenu() {
    setIsMenuOpen(!isMenuOpen);
  }

  return (
    <nav className="fixed w-full bg-purple-950 shadow-md z-50">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold text-white">Smart Make-A-Thon</Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          <Link to="/" className={`hover:text-purple-300 transition ${isActive('/') ? 'text-purple-300 font-medium' : 'text-white'}`}>Home</Link>
          <Link to="/about" className={`hover:text-purple-300 transition ${isActive('/about') ? 'text-purple-300 font-medium' : 'text-white'}`}>About</Link>
          <Link to="/tracks" className={`hover:text-purple-300 transition ${isActive('/tracks') ? 'text-purple-300 font-medium' : 'text-white'}`}>Tracks</Link>
          <Link to="/timeline" className={`hover:text-purple-300 transition ${isActive('/timeline') ? 'text-purple-300 font-medium' : 'text-white'}`}>Timeline</Link>
          <Link to="/prizes" className={`hover:text-purple-300 transition ${isActive('/prizes') ? 'text-purple-300 font-medium' : 'text-white'}`}>Prizes</Link>
          <Link to="/faq" className={`hover:text-purple-300 transition ${isActive('/faq') ? 'text-purple-300 font-medium' : 'text-white'}`}>FAQ</Link>
        </div>
        
        <button className="bg-white text-purple-950 px-4 py-2 rounded-md font-bold hover:bg-purple-100 transition">
          Register Now
        </button>
        
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden flex flex-col justify-center items-center w-6 h-6 space-y-1"
          onClick={toggleMenu}
        >
          <span className={`block h-0.5 w-6 bg-white transform transition duration-300 ease-in-out ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`block h-0.5 w-6 bg-white transition duration-300 ease-in-out ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
          <span className={`block h-0.5 w-6 bg-white transform transition duration-300 ease-in-out ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-purple-950 shadow-lg">
          <div className="container mx-auto px-6 py-4 flex flex-col space-y-4">
            <Link to="/" className={`hover:text-purple-300 transition ${isActive('/') ? 'text-purple-300 font-medium' : 'text-white'}`} onClick={toggleMenu}>Home</Link>
            <Link to="/about" className={`hover:text-purple-300 transition ${isActive('/about') ? 'text-purple-300 font-medium' : 'text-white'}`} onClick={toggleMenu}>About</Link>
            <Link to="/tracks" className={`hover:text-purple-300 transition ${isActive('/tracks') ? 'text-purple-300 font-medium' : 'text-white'}`} onClick={toggleMenu}>Tracks</Link>
            <Link to="/timeline" className={`hover:text-purple-300 transition ${isActive('/timeline') ? 'text-purple-300 font-medium' : 'text-white'}`} onClick={toggleMenu}>Timeline</Link>
            <Link to="/prizes" className={`hover:text-purple-300 transition ${isActive('/prizes') ? 'text-purple-300 font-medium' : 'text-white'}`} onClick={toggleMenu}>Prizes</Link>
            <Link to="/faq" className={`hover:text-purple-300 transition ${isActive('/faq') ? 'text-purple-300 font-medium' : 'text-white'}`} onClick={toggleMenu}>FAQ</Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;