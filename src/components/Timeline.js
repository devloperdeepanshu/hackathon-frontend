// src/components/Timeline.js
import React from 'react';

function Timeline() {
  const events = [
    {
      date: "3rd Aug",
      title: "Registration Starts",
      description: "Kick off your journey—registration opens for all"
    },
    {
      date: "28th Aug",
      title: "Registration Ends",
      description: "Last day to register for Smart Make-A-Thon 2025."
    },
    {
      date: "31st Aug",
      title: "Round 1 Results Declared",
      description: "Find out if you've made it to the next round!"
    },
    {
      date: "6th Sep",
      title: "Hackathon Starts",
      description: "Begin 24 hours of innovation, coding, and creativity."
    }
  ];

  return (
    <section id="timeline" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-4 animate-slide-up">IMPORTANT DATES</h2>
        <div className="w-20 h-1 bg-blue-500 mx-auto mb-12 animate-fade-in"></div>
        <p className="text-center max-w-2xl mx-auto mb-16 text-lg animate-slide-up">
          Key dates for Smart Make-A-Thon 2025. Stay tuned and don't miss your chance to be part of this incredible journey.
        </p>
        
        <div className="max-w-4xl mx-auto">
          {events.map((event, index) => (
            <div 
              key={index} 
              className={`flex ${index % 2 === 0 ? 'flex-row-reverse' : ''} mb-8 animate-slide-up`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="flex-1 flex items-center justify-center">
                <div className="w-4 h-4 bg-blue-500 rounded-full animate-pulse"></div>
                <div className="w-1 h-24 bg-blue-300 mx-2"></div>
              </div>
              <div className={`flex-1 p-6 rounded-xl bg-white shadow-lg transform hover:scale-105 transition-all duration-300 ${index % 2 === 0 ? 'ml-4 text-right' : 'mr-4 text-left'}`}>
                <div className="text-blue-600 font-bold mb-2">{event.date}</div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">{event.title}</h3>
                <p className="text-gray-600">{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Timeline;