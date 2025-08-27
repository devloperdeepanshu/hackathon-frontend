// src/components/Prizes.js
import React from 'react';

function Prizes() {
  const mainPrizes = [
    { position: "1st", title: "Grand Prize Winner", description: "The top team will receive the grand prize along with mentorship opportunities." },
    { position: "2nd", title: "Runner Up", description: "The second-place team will receive exciting prizes and recognition." },
    { position: "3rd", title: "Third Place", description: "The third-place team will be awarded prizes and certificates." }
  ];

  const specialPrizes = [
    { icon: "🏆", title: "Best AI Solution", description: "Special prize for the best AI/ML project." },
    { icon: "🏆", title: "Best Web3 Project", description: "Special prize for the best blockchain project." },
    { icon: "🏆", title: "People's Choice", description: "Award for the project voted by participants." }
  ];

  return (
    <section id="prizes" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-4 animate-slide-up">REWARDS AWAIT</h2>
        <div className="w-20 h-1 bg-blue-500 mx-auto mb-12 animate-fade-in"></div>
        <p className="text-center max-w-2xl mx-auto mb-16 text-lg animate-slide-up">
          Over Rs50,000 in prizes plus exclusive opportunities with our sponsor companies.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {mainPrizes.map((prize, index) => (
            <div 
              key={index} 
              className="text-center p-8 rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 shadow-lg border border-blue-100 transform hover:scale-105 transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-5xl font-bold text-blue-600 mb-4 animate-bounce">{prize.position}</div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">{prize.title}</h3>
              <p className="text-gray-600">{prize.description}</p>
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {specialPrizes.map((prize, index) => (
            <div 
              key={index} 
              className="text-center p-6 rounded-xl bg-white shadow-md border border-blue-100 transform hover:-translate-y-2 transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.2 + 0.3}s` }}
            >
              <div className="text-4xl mb-4 animate-float">{prize.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">{prize.title}</h3>
              <p className="text-gray-600">{prize.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Prizes;