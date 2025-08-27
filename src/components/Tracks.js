// src/components/Tracks.js
import React from 'react';

function Tracks() {
  const tracks = [
    { icon: "🤖", title: "AI & Machine Learning", description: "Build intelligent solutions using cutting-edge AI/ML technologies." },
    { icon: "🔗", title: "Web3", description: "Create decentralized applications and blockchain solutions." },
    { icon: "🏥", title: "Healthcare", description: "Improve healthcare through technology and innovation." },
    { icon: "🎓", title: "Smart Education", description: "Transform education with smart, tech-driven solutions." },
    { icon: "🌱", title: "Sustainability", description: "Innovate for a greener, more sustainable future." },
    { icon: "💡", title: "Open Innovation", description: "Solve any problem—bring your own idea and innovate freely." }
  ];

  return (
    <section id="tracks" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-4 text-purple-950 animate-slide-up">CHOOSE YOUR PATH</h2>
        <div className="w-20 h-1 bg-primary mx-auto mb-12 animate-fade-in"></div>
        <p className="text-center max-w-2xl mx-auto mb-16 text-lg text-gray-700 animate-slide-up">
          Choose your challenge. Each domain offers unique opportunities to innovate and create lasting impact.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tracks.map((track, index) => (
            <div 
              key={index} 
              className="domain-card bg-purple-50 p-6 rounded-xl shadow-md border border-purple-100 transform hover:-translate-y-2 hover:shadow-xl transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-4xl mb-4 animate-bounce">{track.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-purple-950">{track.title}</h3>
              <p className="text-gray-600">{track.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Tracks;