import React, { useState, useEffect } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [score, setScore] = useState(0);
  const [audioIntensity, setAudioIntensity] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setAudioIntensity(Math.random());
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-bg-dark text-white font-sans flex flex-col noise-effect">
      <div className="absolute inset-0 pointer-events-none opacity-20" style={{ backgroundImage: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))', backgroundSize: '100% 2px, 3px 100%' }}></div>

      {/* Skyline */}
      <div className="absolute bottom-0 left-0 right-0 h-80 flex items-end justify-between px-2 pointer-events-none opacity-60">
          {Array.from({length: 15}).map((_, i) => (
             <div key={i} 
                  className="bg-[#050508] border-t border-cyan-accent/20 pulse-effect relative" 
                  style={{ 
                      width: `${40 + Math.random() * 30}px`, 
                      height: `${80 + Math.random() * 120 * (0.8 + audioIntensity * 0.4)}px`,
                      opacity: 0.5 + audioIntensity * 0.5
                  }}>
                  <div className="absolute inset-0 bg-cyan-accent/5 animate-pulse"></div>
                  <div className="absolute top-2 left-1/2 w-1 h-3 bg-cyan-accent opacity-80 shadow-[0_0_5px_cyan]"></div>
             </div>
          ))}
      </div>
      
      {/* Rain Effect */}
      <div className="absolute inset-0 pointer-events-none opacity-10 bg-[url('https://www.transparenttextures.com/patterns/rain.png')]"></div>

      <header className="h-16 border-b border-cyan-accent/30 flex items-center justify-between px-8 bg-header-bg z-10">
        <h1 className="text-xl font-black tracking-tighter text-cyan-accent uppercase italic glitch-flash">Synth-Snake <span className="text-pink-accent">v2.0</span></h1>
        <div className="flex items-center gap-10">
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-widest text-cyan-accent/60">Current Score</span>
            <span className="text-2xl font-mono font-bold leading-none text-pink-accent">{String(score).padStart(5, '0')}</span>
          </div>
        </div>
      </header>
      
      <main className="flex-1 flex gap-0 p-8 relative justify-center items-center">
        <SnakeGame onScoreChange={setScore} audioIntensity={audioIntensity} />
        
        <aside className="ml-8 flex flex-col gap-6 w-80">
            <MusicPlayer />
        </aside>
      </main>
    </div>
  );
}
