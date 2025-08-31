// src/components/Features.js
import React from 'react';

function Features() {
  const features = [
    {
      icon: "💡",
      title: "Cutting-Edge Innovation",
      description: "Access the latest tech, APIs, and mentorship to push boundaries and build impactful solutions that shape tomorrow."
    },
    {
      icon: "👥",
      title: "Elite Community",
      description: "Network with brilliant minds, form lasting partnerships, and grow your professional circle in an inspiring environment."
    },
    {
      icon: "🏢",
      title: "Powered by IEM",
      description: "Organized by IEM, dedicated to empowering creators and driving meaningful change through innovative education."
    }
  ];

  return (
    <section className="py-20 relative bg-black text-white overflow-hidden">
      {/* subtle neon radial background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(168,85,247,0.05),transparent)]"></div>

      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-4xl font-bold text-center mb-12 text-purple-300 drop-shadow-[0_0_15px_rgba(168,85,247,0.9)] animate-slide-up">
          FEATURES OF THE HACKATHON
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="text-center p-8 rounded-2xl bg-black/70 border border-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]
                         transform hover:scale-105 hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(168,85,247,1)] transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="w-20 h-20 bg-purple-800/30 border border-purple-400 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-6 animate-float drop-shadow-[0_0_20px_rgba(168,85,247,0.9)]">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 text-purple-300 drop-shadow-[0_0_10px_rgba(168,85,247,0.8)]">
                {feature.title}
              </h3>
              <p className="text-purple-200 drop-shadow-[0_0_6px_rgba(168,85,247,0.6)]">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
