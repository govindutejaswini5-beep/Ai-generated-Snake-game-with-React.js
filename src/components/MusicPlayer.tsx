import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Music } from 'lucide-react';
import { Track } from '../types';

interface MusicPlayerProps {
  tracks: Track[];
}

export default function MusicPlayer({ tracks }: MusicPlayerProps) {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = tracks[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(console.error);
    } else if (!isPlaying && audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const playNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
    setIsPlaying(true);
  };

  const playPrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration > 0) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleTrackEnded = () => {
    playNext();
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newProgress = parseFloat(e.target.value);
    setProgress(newProgress);
    if (audioRef.current) {
      audioRef.current.currentTime = (newProgress / 100) * audioRef.current.duration;
    }
  };

  const toggleMute = () => setIsMuted(!isMuted);

  return (
    <div className="bg-black p-6 w-full max-w-md mx-auto flex flex-col items-center relative">
      <div className="absolute top-0 left-0 w-full h-full border-2 border-[#00FFFF] pointer-events-none opacity-50" />
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnded}
      />
      
      <div className="w-full flex items-center justify-between mb-6 border-b-2 border-[#FF00FF] pb-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-[#00FFFF] text-black flex items-center justify-center">
            <Music className="w-10 h-10" />
          </div>
          <div>
            <h3 className="text-[#FF00FF] font-bold text-2xl tracking-wide uppercase">{currentTrack.title}</h3>
            <p className="text-[#00FFFF] text-xl">[{currentTrack.artist}]</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button onClick={toggleMute} className="text-[#00FFFF] hover:text-[#FF00FF] transition-colors">
            {isMuted || volume === 0 ? <VolumeX size={28} /> : <Volume2 size={28} />}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              setIsMuted(false);
            }}
            className="w-20 accent-[#FF00FF] h-2 bg-[#00FFFF] appearance-none cursor-pointer"
          />
        </div>
      </div>

      <div className="w-full mb-6 flex items-center gap-4">
        <span className="text-[#00FFFF] text-2xl">SEQ_POS:</span>
        <input
          type="range"
          min="0"
          max="100"
          value={progress || 0}
          onChange={handleSeek}
          className="flex-1 accent-[#00FFFF] h-2 bg-[#FF00FF] appearance-none cursor-pointer"
        />
      </div>

      <div className="flex items-center justify-center gap-8">
        <button
          onClick={playPrev}
          className="p-2 bg-black border-2 border-[#00FFFF] text-[#00FFFF] hover:bg-[#00FFFF] hover:text-black transition-colors"
        >
          <SkipBack size={32} />
        </button>
        <button
          onClick={togglePlay}
          className="p-3 bg-[#FF00FF] text-black hover:bg-[#00FFFF] transition-colors border-2 border-transparent hover:border-black"
        >
          {isPlaying ? <Pause size={40} /> : <Play size={40} className="ml-1" />}
        </button>
        <button
          onClick={playNext}
          className="p-2 bg-black border-2 border-[#00FFFF] text-[#00FFFF] hover:bg-[#00FFFF] hover:text-black transition-colors"
        >
          <SkipForward size={32} />
        </button>
      </div>
    </div>
  );
}
