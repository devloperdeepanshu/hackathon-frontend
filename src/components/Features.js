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
    <section className="py-20 bg-purple-50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="text-center p-8 rounded-2xl bg-white shadow-lg border border-purple-100 transform hover:-translate-y-2 transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6 animate-float">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 text-purple-950">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;