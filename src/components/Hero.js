// src/components/Hero.js
import React, { useState, useEffect } from "react";

function Hero() {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const countDownDate = new Date("Sep 6, 2025 00:00:00").getTime();
    const interval = setInterval(function () {
      const now = new Date().getTime();
      const distance = countDownDate - now;

      setDays(Math.floor(distance / (1000 * 60 * 60 * 24)));
      setHours(
        Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      );
      setMinutes(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)));
      setSeconds(Math.floor((distance % (1000 * 60)) / 1000));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative pt-32 pb-20 bg-black text-white overflow-hidden">
      {/* Background video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover opacity-20"
        autoPlay
        loop
        muted
      >
        <source src="/earth.mp4" type="video/mp4" />
      </video>

      {/* Overlay for darkness */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative container mx-auto px-6 text-center z-10">
        <div className="text-sm uppercase tracking-wider mb-2 animate-fade-in text-gray-300">
          SEPTEMBER 6-7TH, 2025 - IEM MANAGEMENT HOUSE, KOLKATA
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-slide-up drop-shadow-[0_0_20px_#00f6ff]">
          Where innovation meets execution.
        </h1>
        <p className="text-xl mb-12 animate-slide-up text-gray-300">
          Join 1000+ visionaries for 24 hours of groundbreaking creation.
        </p>
{/* Countdown */}
<div className="flex justify-center space-x-4 md:space-x-6 mb-16 bg-black/50 py-6 px-8 rounded-2xl backdrop-blur-md shadow-[0_0_25px_#00ffea] transition transform hover:scale-105">
  {[{ label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Minutes", value: minutes },
    { label: "Seconds", value: seconds }
  ].map((item, index) => (
    <div
      key={index}
      className="text-center px-3 py-2 rounded-xl transition transform hover:scale-110"
    >
      <div 
        className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent animate-pulse"
        style={{
          WebkitTextStroke: "1.5px #00f6ff", // neon cyan outline
          textStroke: "1.5px #00f6ff",
          textShadow: `
            0 0 5px #00f6ff,
            0 0 10px #00f6ff,
            0 0 20px #ff00ff,
            0 0 30px #ff00ff
          `
        }}
      >
        {item.value}
      </div>

      <div className="text-sm uppercase tracking-wider mt-2 text-gray-300">
        {item.label}
      </div>
    </div>
  ))}
</div>

        {/* Button */}
       <button className="bg-black text-cyan-400 px-10 py-3 rounded-xl font-bold 
  btn-neon btn-neon-hover transition transform hover:scale-110">
  Register Now
</button>

      </div>
    </section>
  );
}

export default Hero;
