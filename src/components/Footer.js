// src/components/Footer.js
import React from 'react';

function Footer() {
  return (
    <footer className="bg-purple-950 text-white py-12 animate-slide-up">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <h3 className="text-xl font-bold mb-2">Smart Make-A-Thon</h3>
            <p className="text-purple-300">24-hour innovation hackathon. Where visionaries, creators, and technologists build the future together.</p>
          </div>
          
          <div className="flex flex-col space-y-2">
            <a href="mailto:iemsmartdevathon@gmail.com" className="flex items-center hover:text-purple-300 transition">
              <span className="mr-2">✉️</span> iemsmartdevathon@gmail.com
            </a>
            <a href="tel:+918582882076" className="flex items-center hover:text-purple-300 transition">
              <span className="mr-2">📞</span> +91 8582882076
            </a>
            <div className="flex items-center text-purple-300">
              <span className="mr-2">🏢</span> IEM Management House, Kolkata, West Bengal, India
            </div>
          </div>
        </div>
        
        <div className="border-t border-purple-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-purple-300 text-sm mb-4 md:mb-0">© 2025 Smart Make-A-Thon. All rights reserved.</p>
          
          <div className="flex space-x-6">
            <a href="#" className="text-purple-300 hover:text-purple-200 transition">Sponsorship Brochure</a>
            <a href="#" className="text-purple-300 hover:text-purple-200 transition">Hacker's Guide</a>
            <a href="#" className="text-purple-300 hover:text-purple-200 transition">Contact Us</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;