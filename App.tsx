
import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Premium from './components/Premium';
import Footer from './components/Footer';
import { StarIcon } from './components/icons/StarIcon';

const App: React.FC = () => {
  const [cursorPosition, setCursorPosition] = useState({ x: -100, y: -100 });
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateCursorPosition = (e: MouseEvent) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', updateCursorPosition);
    return () => window.removeEventListener('mousemove', updateCursorPosition);
  }, []);

  const handleScroll = useCallback(() => {
    const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (window.scrollY / totalHeight) * 100;
    setScrollProgress(progress);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <div className="bg-slate-900 min-h-screen font-heading text-white overflow-x-hidden relative">
      {/* Background */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-[#1a0c3b] via-[#0f0f2b] to-[#0c1a3b] overflow-hidden">
        <div id="stars1" className="absolute w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-40 animate-[spin_60s_linear_infinite]"></div>
        <div id="stars2" className="absolute w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 animate-[spin_90s_linear_infinite_reverse]"></div>
      </div>

      {/* Custom Cursor */}
      <div 
        className="custom-cursor" 
        style={{ left: `${cursorPosition.x}px`, top: `${cursorPosition.y}px` }}
      >
        <StarIcon className="w-8 h-8 text-neon-blue drop-shadow-glow-blue" />
      </div>

      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 z-50">
        <div 
          className="h-full bg-gradient-to-r from-neon-purple to-neon-blue shadow-glow-blue"
          style={{ width: `${scrollProgress}%` }}
        ></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Header />
        <main>
          <Hero />
          <Features />
          <Premium />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
