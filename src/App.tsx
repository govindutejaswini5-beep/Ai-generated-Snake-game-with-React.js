/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Track } from './types';

const TRACKS: Track[] = [
  {
    id: '1',
    title: 'SECTOR_01_DRIFT',
    artist: 'UNKNOWN_ENTITY',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    coverUrl: ''
  },
  {
    id: '2',
    title: 'CORRUPTED_PULSE',
    artist: 'SYS.ADMIN',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    coverUrl: ''
  },
  {
    id: '3',
    title: 'VOID_HORIZON',
    artist: 'NULL_PTR',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    coverUrl: ''
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#00FFFF] font-vt323 overflow-hidden relative selection:bg-[#FF00FF] selection:text-[#00FFFF] scanlines">
      <div className="static-noise" />

      <div className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex flex-col items-center justify-between">
        
        {/* Header */}
        <header className="w-full text-center mb-8 mt-4">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter glitch-text" data-text="SYS.EXEC(SNAKE)">
            SYS.EXEC(SNAKE)
          </h1>
          <p className="text-[#FF00FF] text-2xl tracking-widest mt-2 animate-pulse">
            {'>'} AUDIO_SUBSYSTEM_LINKED
          </p>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 w-full flex flex-col items-center justify-center gap-12">
          
          {/* Game Container */}
          <div className="w-full max-w-2xl flex justify-center border-4 border-[#00FFFF] p-2 bg-black relative shadow-[8px_8px_0px_#FF00FF]">
            <div className="absolute top-0 left-0 w-full h-1 bg-[#FF00FF] animate-pulse opacity-50" />
            <SnakeGame />
          </div>

          {/* Music Player Container */}
          <div className="w-full max-w-xl pb-8 border-2 border-[#FF00FF] bg-[#0a0a0a] p-1 shadow-[-8px_8px_0px_#00FFFF]">
            <MusicPlayer tracks={TRACKS} />
          </div>
          
        </main>
      </div>
    </div>
  );
}
