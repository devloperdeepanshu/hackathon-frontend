// src/components/Tracks.js
import React from 'react';

function Tracks() {
  const tracks = [
    { icon: "🪐", title: "AI & Machine Learning", description: "Build intelligent solutions using cutting-edge AI/ML technologies." },
    { icon: "🌌", title: "Web3", description: "Create decentralized applications and blockchain solutions." },
    { icon: "🌍", title: "Healthcare", description: "Improve healthcare through technology and innovation." },
    { icon: "🌠", title: "Smart Education", description: "Transform education with smart, tech-driven solutions." },
    { icon: "☄️", title: "Sustainability", description: "Innovate for a greener, more sustainable future." },
    { icon: "🌙", title: "Open Innovation", description: "Solve any problem—bring your own idea and innovate freely." }
  ];

  return (
    <section id="tracks" className="py-20 relative bg-black text-white overflow-hidden">
      {/* Subtle neon background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.15),transparent)]"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-4xl font-bold text-center mb-4 text-purple-300 drop-shadow-[0_0_15px_rgba(168,85,247,0.9)] animate-slide-up">
          🌌 CHOOSE YOUR PATH
        </h2>
        <div className="w-24 h-1 bg-purple-400 mx-auto mb-12 rounded-full shadow-[0_0_12px_rgba(168,85,247,1)] animate-fade-in"></div>
        
        <p className="text-center max-w-2xl mx-auto mb-16 text-lg text-purple-200 animate-slide-up drop-shadow-[0_0_8px_rgba(168,85,247,0.7)]">
          Choose your challenge. Each domain offers unique opportunities to innovate and create lasting impact.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tracks.map((track, index) => (
            <div 
              key={index} 
              className="relative bg-black/70 p-8 rounded-2xl border border-purple-500
                         shadow-[0_0_20px_rgba(168,85,247,0.5)]
                         transition-all duration-300 transform hover:-translate-y-4 hover:scale-110
                         hover:shadow-[0_0_20px_rgba(168,85,247,1),0_0_40px_rgba(59,130,246,0.8)]
                         hover:bg-black/50 animate-slide-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="text-6xl mb-6 animate-bounce
                              hover:drop-shadow-[0_0_20px_rgba(168,85,247,1),0_0_40px_rgba(59,130,246,0.8)]">
                {track.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3 text-purple-200 drop-shadow-[0_0_12px_rgba(168,85,247,0.9)] hover:drop-shadow-[0_0_18px_rgba(168,85,247,1),0_0_35px_rgba(59,130,246,0.8)]">
                {track.title}
              </h3>
              <p className="text-purple-300 drop-shadow-[0_0_8px_rgba(168,85,247,0.6)] hover:drop-shadow-[0_0_15px_rgba(168,85,247,0.9)]">
                {track.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Tracks;
