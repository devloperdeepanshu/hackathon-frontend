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
    <section id="faq" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-4 animate-slide-up">FAQ HUB</h2>
        <div className="w-20 h-1 bg-blue-500 mx-auto mb-12 animate-fade-in"></div>
        <p className="text-center max-w-2xl mx-auto mb-16 text-lg animate-slide-up">
          Find instant answers to all your questions about Smart Make-A-Thon 2025
        </p>
        
        <div className="max-w-3xl mx-auto">
          {faqItems.map((item, index) => (
            <div 
              key={index} 
              className={`faq-item mb-4 bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 animate-slide-up ${activeIndex === index ? 'active ring-2 ring-blue-500' : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <button 
                className="w-full px-6 py-4 text-left font-medium flex justify-between items-center text-gray-800 hover:text-blue-600 transition-colors"
                onClick={() => toggleFAQ(index)}
              >
                <span>{item.question}</span>
                <span className="text-blue-500">{activeIndex === index ? '−' : '+'}</span>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${activeIndex === index ? 'max-h-96' : 'max-h-0'}`}>
                <div className="px-6 pb-4 text-gray-600">
                  {item.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center animate-slide-up">
          <h3 className="text-xl font-bold mb-6 text-gray-800">Need Assistance?</h3>
          <p className="mb-8 text-gray-600">Our team is ready to help — whether it's about registration, rules, or general queries.</p>
          
          <div className="flex flex-col md:flex-row justify-center space-y-4 md:space-y-0 md:space-x-8">
            <a href="mailto:iemsmartdevathon@gmail.com" className="flex items-center justify-center text-blue-600 hover:text-blue-800 transition-colors animate-float">
              <span className="mr-2">✉️</span> Email Us
            </a>
            <a href="#" className="flex items-center justify-center text-blue-600 hover:text-blue-800 transition-colors animate-float" style={{ animationDelay: '0.2s' }}>
              <span className="mr-2">💬</span> Join Discord
            </a>
            <a href="#" className="flex items-center justify-center text-blue-600 hover:text-blue-800 transition-colors animate-float" style={{ animationDelay: '0.4s' }}>
              <span className="mr-2">📄</span> Brochure
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQ;