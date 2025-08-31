// src/components/FAQ.js
import React, { useState } from 'react';

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  function toggleFAQ(index) {
    if (activeIndex === index) {
      setActiveIndex(null);
    } else {
      setActiveIndex(index);
    }
  }

  const faqItems = [
    {
      question: "What is Smart Make-A-Thon 2025?",
      answer: "Smart Make-A-Thon is a flagship 24-hour hackathon powered by IEM, where creativity meets technology in an extraordinary journey of innovation."
    },
    {
      question: "When and where is the event?",
      answer: "The event will take place on September 6-7th, 2025 at IEM Management House, Kolkata."
    },
    {
      question: "How do I register for the hackathon?",
      answer: "You can register by clicking on the Register Now button on our website and filling out the registration form."
    },
    {
      question: "Is there a registration fee?",
      answer: "No, there is no registration fee for participating in Smart Make-A-Thon 2025."
    },
    {
      question: "Can I participate as a team?",
      answer: "Yes, you can participate as a team of up to 4 members. You can also register individually and we'll help you form a team."
    },
    {
      question: "What technologies can I use?",
      answer: "You can use any technologies, frameworks, or programming languages you're comfortable with to build your solution."
    }
  ];

  return (
    <section id="faq" className="py-20 relative bg-black text-white overflow-hidden">
      {/* subtle neon glow background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.05),transparent)]"></div>

      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-4xl font-bold text-center mb-4 text-purple-300 drop-shadow-[0_0_15px_rgba(168,85,247,0.9)] animate-slide-up">
          FAQ HUB
        </h2>
        <div className="w-24 h-1 bg-purple-400 mx-auto mb-12 rounded-full shadow-[0_0_12px_rgba(168,85,247,1)] animate-fade-in"></div>
        <p className="text-center max-w-2xl mx-auto mb-16 text-lg text-purple-200 drop-shadow-[0_0_8px_rgba(168,85,247,0.7)] animate-slide-up">
          Find instant answers to all your questions about Smart Make-A-Thon 2025
        </p>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqItems.map((item, index) => (
            <div 
              key={index} 
              className={`faq-item relative bg-black/70 border border-purple-500 rounded-2xl shadow-[0_0_10px_rgba(168,85,247,0.5)]
                          overflow-hidden transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(168,85,247,1)]
                          ${activeIndex === index ? 'ring-2 ring-purple-400' : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <button 
                className="w-full px-6 py-4 text-left font-medium flex justify-between items-center text-purple-200 drop-shadow-[0_0_8px_rgba(168,85,247,0.7)] hover:text-purple-400 transition-colors"
                onClick={() => toggleFAQ(index)}
              >
                <span>{item.question}</span>
                <span className="text-purple-400">{activeIndex === index ? '−' : '+'}</span>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${activeIndex === index ? 'max-h-96' : 'max-h-0'}`}>
                <div className="px-6 pb-4 text-purple-300 drop-shadow-[0_0_6px_rgba(168,85,247,0.6)]">
                  {item.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center animate-slide-up">
          <h3 className="text-2xl font-bold mb-6 text-purple-200 drop-shadow-[0_0_10px_rgba(168,85,247,0.9)]">Need Assistance?</h3>
          <p className="mb-8 text-purple-300 drop-shadow-[0_0_8px_rgba(168,85,247,0.7)]">Our team is ready to help — whether it's about registration, rules, or general queries.</p>

          <div className="flex flex-col md:flex-row justify-center space-y-4 md:space-y-0 md:space-x-8">
            <a href="mailto:iemsmartdevathon@gmail.com" className="flex items-center justify-center text-purple-400 hover:text-purple-200 drop-shadow-[0_0_12px_rgba(168,85,247,0.9)] transition-colors animate-float">
              <span className="mr-2">✉️</span> Email Us
            </a>
            <a href="#" className="flex items-center justify-center text-purple-400 hover:text-purple-200 drop-shadow-[0_0_12px_rgba(168,85,247,0.9)] transition-colors animate-float" style={{ animationDelay: '0.2s' }}>
              <span className="mr-2">💬</span> Join Discord
            </a>
            <a href="#" className="flex items-center justify-center text-purple-400 hover:text-purple-200 drop-shadow-[0_0_12px_rgba(168,85,247,0.9)] transition-colors animate-float" style={{ animationDelay: '0.4s' }}>
              <span className="mr-2">📄</span> Brochure
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQ;
