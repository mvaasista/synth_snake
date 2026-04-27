import React, { useState } from 'react';
import { Play, Pause, SkipForward, SkipBack } from 'lucide-react';

const songs = [
  { id: 1, title: 'Cyber Pulse', artist: 'NeonBot AI' },
  { id: 2, title: 'Synthetic Dreams', artist: 'SynthMorph AI' },
  { id: 3, title: 'Grid Runner', artist: 'BeatLogic AI' }
];

export default function MusicPlayer() {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFading, setIsFading] = useState(false);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const handleNavigation = (direction: 'next' | 'prev') => {
    setIsFading(true);
    setTimeout(() => {
      setCurrentSongIndex((prev) => {
        const next = direction === 'next' ? prev + 1 : prev - 1;
        return (next + songs.length) % songs.length;
      });
      setIsPlaying(true);
      setIsFading(false);
    }, 300);
  };
  
  const skipSong = () => handleNavigation('next');
  const prevSong = () => handleNavigation('prev');

  const currentSong = songs[currentSongIndex];

  return (
    <div className="border border-cyan-accent/30 bg-header-bg p-6 rounded-lg w-80 shadow-[0_0_20px_rgba(6,182,212,0.1)]">
      <h2 className={`text-cyan-accent font-bold text-lg mb-1 tracking-widest uppercase italic transition-opacity duration-300 ${isFading ? 'opacity-0' : 'opacity-100'}`}>{currentSong.title}</h2>
      <p className={`text-gray-500 text-xs mb-6 uppercase transition-opacity duration-300 ${isFading ? 'opacity-0' : 'opacity-100'}`}>{currentSong.artist}</p>
      
      <div className="flex items-center justify-between text-cyan-accent">
        <button onClick={prevSong} className="p-3 bg-black rounded-full border border-cyan-accent/30 hover:border-cyan-accent transition-colors">
          <SkipBack size={20} />
        </button>
        <button onClick={togglePlay} className="p-3 bg-cyan-accent text-black rounded-full hover:bg-cyan-400 transition-colors">
          {isPlaying ? <Pause size={24} /> : <Play size={24} />}
        </button>
        <button onClick={skipSong} className="p-3 bg-black rounded-full border border-cyan-accent/30 hover:border-cyan-accent transition-colors">
          <SkipForward size={20} />
        </button>
      </div>
      <div className="mt-6 h-1 bg-gray-800 rounded-full overflow-hidden">
        <div className={`h-full bg-cyan-accent transition-all duration-300 ${isPlaying ? 'w-full animate-progress' : 'w-0'}`} />
      </div>
    </div>
  );
}
