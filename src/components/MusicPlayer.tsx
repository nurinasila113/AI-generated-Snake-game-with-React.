import { Play, Pause, SkipForward, SkipBack } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const TRACKS = [
  { id: 1, title: 'Neon Drive (AI Gen)', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'Cybernetic Pulse (AI Gen)', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'Digital Horizon (AI Gen)', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
];

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    
    // Automatically play the next track if we change tracks while playing
    const handleCanPlay = () => {
      if (isPlaying) {
         audio.play().catch(e => console.error(e));
      }
    };

    audio.addEventListener('canplay', handleCanPlay);
    return () => audio.removeEventListener('canplay', handleCanPlay);
  }, [isPlaying, currentTrackIndex]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      <audio 
        ref={audioRef} 
        src={currentTrack.src} 
        onEnded={handleNext}
      />
      
      {/* Player Disk & Controls */}
      <div className="bg-gray-900/30 border border-white/10 rounded-sm p-6 flex flex-col items-center text-center w-full relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-cyan-500/50"></div>
        <div className={`w-32 h-32 bg-gradient-to-br from-cyan-500 to-fuchsia-500 rounded-none mb-6 relative transition-transform duration-[4000ms] ease-linear ${isPlaying ? 'animate-[spin_4s_linear_infinite]' : ''}`}>
          <div className="absolute inset-2 bg-[#050505] flex items-center justify-center">
             <div className="w-12 h-12 border-2 border-cyan-400/50 flex items-center justify-center">
                <div className="w-0 h-0 border-t-8 border-t-transparent border-l-[12px] border-l-cyan-400 border-b-8 border-b-transparent ml-1"></div>
             </div>
          </div>
        </div>
        <h2 className="text-lg font-bold tracking-widest uppercase mb-1 text-white">{currentTrack.title}</h2>
        <p className="text-[11px] text-fuchsia-400 uppercase tracking-widest font-semibold">{isPlaying ? 'Playing Simulation' : 'System Paused'}</p>

        <div className="flex items-center gap-8 mt-8 mb-2">
          <button onClick={handlePrev} className="text-cyan-400 opacity-60 hover:opacity-100 transition-all hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] cursor-pointer">
            <SkipBack className="w-6 h-6" />
          </button>
          <button 
            onClick={handlePlayPause}
            className="w-14 h-14 bg-transparent border-2 border-fuchsia-500 text-fuchsia-500 rounded-sm flex items-center justify-center transform transition-transform hover:scale-110 hover:shadow-[0_0_20px_rgba(217,70,239,0.5)] shadow-[0_0_10px_rgba(217,70,239,0.3)] cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 fill-fuchsia-500 drop-shadow-[0_0_5px_rgba(217,70,239,0.8)]" />
            ) : (
              <Play className="w-6 h-6 fill-fuchsia-500 ml-1 drop-shadow-[0_0_5px_rgba(217,70,239,0.8)]" />
            )}
          </button>
          <button onClick={handleNext} className="text-cyan-400 opacity-60 hover:opacity-100 transition-all hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] cursor-pointer">
            <SkipForward className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Playlist */}
      <div className="bg-fuchsia-900/10 border border-fuchsia-500/20 rounded-none p-4 w-full">
        <span className="text-[10px] uppercase tracking-tighter text-fuchsia-400 block mb-3 font-bold">Neural Audio Feed</span>
        <div className="space-y-3">
          {TRACKS.map((track, i) => {
            const isCurrent = i === currentTrackIndex;
            return (
              <div 
                key={track.id} 
                onClick={() => setCurrentTrackIndex(i)}
                className={`p-4 rounded-none flex flex-col gap-1 transition-all cursor-pointer ${
                  isCurrent 
                    ? 'bg-gray-900/40 border border-cyan-900/30 ring-1 ring-cyan-400/20 shadow-[0_0_15px_rgba(34,211,238,0.1)]' 
                    : 'bg-transparent border border-white/5 opacity-60 hover:opacity-100'
                }`}
              >
                <span className={`text-xs font-mono ${isCurrent ? 'text-cyan-400' : 'text-gray-500'}`}>
                  0{i + 1}. {isCurrent ? 'NOW PLAYING' : 'QUEUED'}
                </span>
                <span className="font-bold text-sm tracking-wide uppercase text-white">{track.title}</span>
                <span className="text-[10px] text-gray-500 uppercase">AI GEN</span>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* System Status */}
      <div className="bg-cyan-900/10 border border-cyan-500/20 rounded-none p-4">
        <span className="text-[10px] uppercase tracking-tighter text-cyan-400 block mb-2 font-bold">Status Report</span>
        <div className="text-[11px] leading-relaxed text-gray-400 font-mono">
          &gt; SYSTEM STABLE<br/>
          &gt; SYNC_AUDIO: ACTIVE<br/>
          &gt; NEURAL_DRIVE: 14%
        </div>
      </div>
    </div>
  );
}
