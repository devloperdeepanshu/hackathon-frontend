// src/components/Footer.js
import React from 'react';

function Footer() {
  return (
    <footer className="relative bg-black text-white py-12 border-t border-purple-800">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Left Section */}
          <div className="mb-6 md:mb-0 max-w-lg">
            <h3 className="text-2xl font-bold mb-2 neon-text">
              Smart Make-A-Thon
            </h3>
            <p className="text-purple-300 neon-subtext">
              24-hour innovation hackathon. Where visionaries, creators, and technologists build the future together.
            </p>
          </div>

          {/* Contact Section */}
          <div className="flex flex-col space-y-3 text-sm">
            <a
              href="mailto:iemsmartdevathon@gmail.com"
              className="flex items-center hover:text-purple-300 transition neon-link"
            >
              <span className="mr-2">✉️</span> iemsmartdevathon@gmail.com
            </a>
            <a
              href="tel:+918582882076"
              className="flex items-center hover:text-purple-300 transition neon-link"
            >
              <span className="mr-2">📞</span> +91 8582882076
            </a>
            <div className="flex items-center text-purple-300 neon-subtext">
              <span className="mr-2">🏢</span> IEM Management House, Kolkata, West Bengal, India
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-purple-800 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-purple-300 text-sm neon-subtext mb-4 md:mb-0">
            © 2025 Smart Make-A-Thon. All rights reserved.
          </p>

          <div className="flex space-x-8">
            <a href="#" className="neon-link">Sponsorship Brochure</a>
            <a href="#" className="neon-link">Hacker's Guide</a>
            <a href="#" className="neon-link">Contact Us</a>
          </div>
        </div>
      </div>

      {/* Neon glow effect behind footer */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 via-purple-700/10 to-purple-900/20 pointer-events-none blur-3xl"></div>
    </footer>
  );
}

export default Footer;
