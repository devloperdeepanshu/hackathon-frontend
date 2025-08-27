// src/pages/Home.js
import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Features from '../components/Features';
import Tracks from '../components/Tracks';
import Timeline from '../components/Timeline';
import Prizes from '../components/Prizes';
import FAQ from '../components/FAQ';

function Home() {
  return (
    <div>
      <Hero />
      <About />
      <Features />
      <Tracks />
      <Timeline />
      <Prizes />
      <FAQ />
    </div>
  );
}

export default Home;