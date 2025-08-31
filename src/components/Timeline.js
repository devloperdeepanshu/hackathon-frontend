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
    <section id="timeline" className="py-20 relative bg-black text-white overflow-hidden">
      {/* Neon background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.1),transparent)]"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-4xl font-bold text-center mb-4 text-purple-300 drop-shadow-[0_0_15px_rgba(168,85,247,0.9)] animate-slide-up">
          IMPORTANT DATES
        </h2>
        <div className="w-24 h-1 bg-purple-400 mx-auto mb-12 rounded-full shadow-[0_0_12px_rgba(168,85,247,1)] animate-fade-in"></div>
        <p className="text-center max-w-2xl mx-auto mb-16 text-lg text-purple-200 drop-shadow-[0_0_8px_rgba(168,85,247,0.7)] animate-slide-up">
          Key dates for Smart Make-A-Thon 2025. Stay tuned and don't miss your chance to be part of this incredible journey.
        </p>

        <div className="max-w-4xl mx-auto relative">
          {events.map((event, index) => (
            <div 
              key={index} 
              className={`flex ${index % 2 === 0 ? 'flex-row-reverse' : ''} mb-12 animate-slide-up`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Timeline dot & line */}
              <div className="flex-1 flex flex-col items-center justify-start relative">
                <div className="w-5 h-5 bg-purple-400 rounded-full animate-pulse shadow-[0_0_15px_rgba(168,85,247,0.9)]"></div>
                <div className="w-1 h-32 bg-purple-600/40 mx-2"></div>
              </div>

              {/* Event card */}
              <div className={`flex-1 p-6 rounded-2xl bg-black/70 border border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.5)]
                               transform transition-all duration-300 hover:scale-105 hover:-translate-y-2
                               hover:shadow-[0_0_25px_rgba(168,85,247,1),0_0_40px_rgba(59,130,246,0.7)]
                               ${index % 2 === 0 ? 'ml-4 text-right' : 'mr-4 text-left'}`}>
                <div className="text-purple-400 font-bold mb-2 drop-shadow-[0_0_10px_rgba(168,85,247,0.9)]">{event.date}</div>
                <h3 className="text-2xl font-bold mb-2 text-purple-200 drop-shadow-[0_0_12px_rgba(168,85,247,0.9)]">{event.title}</h3>
                <p className="text-purple-300 drop-shadow-[0_0_8px_rgba(168,85,247,0.7)]">{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Timeline;
