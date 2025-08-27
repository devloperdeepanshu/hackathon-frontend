// src/components/Hero.js
import React, { useState, useEffect } from 'react';

function Hero() {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    // Set the date we're counting down to
    const countDownDate = new Date("Sep 6, 2025 00:00:00").getTime();

    // Update the count down every 1 second
    const interval = setInterval(function() {
      // Get today's date and time
      const now = new Date().getTime();
      
      // Find the distance between now and the count down date
      const distance = countDownDate - now;
      
      // Time calculations for days, hours, minutes and seconds
      setDays(Math.floor(distance / (1000 * 60 * 60 * 24)));
      setHours(Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)));
      setMinutes(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)));
      setSeconds(Math.floor((distance % (1000 * 60)) / 1000));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-purple-950 via-primary to-secondary text-white">
      <div className="container mx-auto px-6 text-center">
        <div className="text-sm uppercase tracking-wider mb-2 animate-fade-in">SEPTEMBER 6-7TH, 2025 - IEM MANAGEMENT HOUSE, KOLKATA</div>
        <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-slide-up">Where innovation meets execution.</h1>
        <p className="text-xl mb-12 animate-slide-up">Join 1000+ visionaries for 24 hours of groundbreaking creation.</p>
        
        <div className="flex justify-center space-x-4 md:space-x-6 mb-16 bg-black/30 py-6 px-8 rounded-2xl backdrop-blur-sm animate-bounce-in">
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent animate-pulse">
              {days}
            </div>
            <div className="text-sm uppercase tracking-wider mt-2">Days</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent animate-pulse">
              {hours}
            </div>
            <div className="text-sm uppercase tracking-wider mt-2">Hours</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent animate-pulse">
              {minutes}
            </div>
            <div className="text-sm uppercase tracking-wider mt-2">Minutes</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent animate-pulse">
              {seconds}
            </div>
            <div className="text-sm uppercase tracking-wider mt-2">Seconds</div>
          </div>
        </div>
        
        <button className="bg-white text-primary px-8 py-3 rounded-md font-bold hover:bg-gray-100 transition transform hover:scale-105 animate-float">
          Register Now
        </button>
      </div>
    </section>
  );
}

export default Hero;