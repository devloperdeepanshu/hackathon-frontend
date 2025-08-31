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
    <section id="prizes" className="py-20 relative bg-black text-white overflow-hidden">
      {/* Subtle neon background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.1),transparent)]"></div>

      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-4xl font-bold text-center mb-4 text-purple-300 drop-shadow-[0_0_15px_rgba(168,85,247,0.9)] animate-slide-up">
          REWARDS AWAIT
        </h2>
        <div className="w-24 h-1 bg-purple-400 mx-auto mb-12 rounded-full shadow-[0_0_12px_rgba(168,85,247,1)] animate-fade-in"></div>
        <p className="text-center max-w-2xl mx-auto mb-16 text-lg text-purple-200 drop-shadow-[0_0_8px_rgba(168,85,247,0.7)] animate-slide-up">
          Over Rs50,000 in prizes plus exclusive opportunities with our sponsor companies.
        </p>

        {/* Main Prizes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {mainPrizes.map((prize, index) => (
            <div 
              key={index} 
              className="relative text-center p-8 rounded-2xl bg-black/70 border border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.5)]
                         transform transition-all duration-300 hover:scale-105 hover:-translate-y-2
                         hover:shadow-[0_0_25px_rgba(168,85,247,1),0_0_40px_rgba(59,130,246,0.7)] animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-5xl font-bold text-purple-400 mb-4 animate-bounce drop-shadow-[0_0_15px_rgba(168,85,247,0.9)]">{prize.position}</div>
              <h3 className="text-2xl font-bold mb-2 text-purple-200 drop-shadow-[0_0_12px_rgba(168,85,247,0.9)]">{prize.title}</h3>
              <p className="text-purple-300 drop-shadow-[0_0_8px_rgba(168,85,247,0.7)]">{prize.description}</p>
            </div>
          ))}
        </div>

        {/* Special Prizes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {specialPrizes.map((prize, index) => (
            <div 
              key={index} 
              className="relative text-center p-6 rounded-2xl bg-black/70 border border-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]
                         transform transition-all duration-300 hover:scale-105 hover:-translate-y-2
                         hover:shadow-[0_0_25px_rgba(168,85,247,1),0_0_40px_rgba(59,130,246,0.7)] animate-slide-up"
              style={{ animationDelay: `${index * 0.15 + 0.3}s` }}
            >
              <div className="text-4xl mb-4 animate-float drop-shadow-[0_0_15px_rgba(168,85,247,0.9)]">{prize.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-purple-200 drop-shadow-[0_0_12px_rgba(168,85,247,0.9)]">{prize.title}</h3>
              <p className="text-purple-300 drop-shadow-[0_0_8px_rgba(168,85,247,0.7)]">{prize.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Prizes;
