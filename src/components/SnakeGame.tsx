import { useSnake } from '../hooks/useSnake';
import { Play, RotateCcw } from 'lucide-react';
import { useEffect, useRef } from 'react';

export function SnakeGame() {
  const { snake, food, isGameOver, isPaused, score, startGame, gridSize } = useSnake();
  const boardRef = useRef<HTMLDivElement>(null);

  // Auto focus the board when game is active so keyboard events work 
  // without having to click the general window space.
  useEffect(() => {
    if (!isGameOver && !isPaused && boardRef.current) {
      boardRef.current.focus();
    }
  }, [isGameOver, isPaused]);

  return (
    <div className="flex flex-col items-center justify-center relative w-full">
      {/* Score Header */}
      <div className="flex justify-end w-full max-w-[400px] mb-8">
        <div className="flex flex-col items-end">
          <span className="text-xs uppercase text-gray-500 tracking-widest font-bold">Session Score</span>
          <span className="text-7xl md:text-[5.5rem] font-digital text-fuchsia-500 drop-shadow-[0_0_15px_rgba(217,70,239,1)] glitch-effect leading-none mt-2" data-text={score.toString().padStart(6, '0')}>
            {score.toString().padStart(6, '0')}
          </span>
        </div>
      </div>

      {/* Game Board Container */}
      <div className="w-full max-w-[400px] aspect-square bg-[#0a0a0a] border-4 border-gray-900 rounded-sm relative p-[2px] shadow-[0_0_50px_rgba(0,0,0,1)]">
        {/* Mock background pattern */}
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)`,
            backgroundSize: `${100 / gridSize}% ${100 / gridSize}%`
          }}
        ></div>

        {/* The Grid Canvas equivalent */}
        <div 
          ref={boardRef}
          tabIndex={0}
          className="relative w-full h-full outline-none"
        >
          {/* Overlays */}
          {isGameOver && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm">
              <h2 className="text-4xl font-digital text-fuchsia-500 tracking-widest mb-6 drop-shadow-[0_0_10px_rgba(217,70,239,0.8)] uppercase glitch-effect" data-text={score > 0 ? 'Simulation Ended' : 'Neural Idle'}>
                {score > 0 ? 'Simulation Ended' : 'Neural Idle'}
              </h2>
              <button
                onClick={startGame}
                className="flex items-center space-x-2 bg-transparent border border-cyan-400 text-cyan-400 px-6 py-3 rounded-sm hover:bg-cyan-400/10 hover:shadow-[0_0_15px_rgba(34,211,238,0.4)] transition-all font-mono uppercase tracking-widest text-sm outline-none cursor-pointer drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] focus:bg-cyan-400/20"
              >
                {score > 0 ? <RotateCcw className="w-5 h-5 mr-2 drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]" /> : <Play className="w-5 h-5 mr-2 drop-shadow-[0_0_5px_rgba(34,211,238,0.8)] fill-cyan-400/50" />}
                {score > 0 ? 'Restart Sync' : 'Initialize Sync'}
              </button>
            </div>
          )}

          {isPaused && !isGameOver && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#050505]/50 backdrop-blur-sm border-2 border-cyan-500/20">
              <h2 className="text-4xl font-digital font-bold text-cyan-400 tracking-widest animate-pulse glitch-effect" data-text="PAUSED">
                PAUSED
              </h2>
            </div>
          )}

          {/* Snake */}
          {!isGameOver && snake.map((segment, index) => {
            const isHead = index === 0;
            return (
              <div
                key={`${segment.x}-${segment.y}-${index}`}
                className="absolute"
                style={{
                  width: `${100 / gridSize}%`,
                  height: `${100 / gridSize}%`,
                  left: `${(segment.x * 100) / gridSize}%`,
                  top: `${(segment.y * 100) / gridSize}%`,
                }}
              >
                <div className={`w-full h-full ${
                  isHead 
                    ? 'bg-cyan-400 shadow-[0_0_10px_#22d3ee] z-20 relative' 
                    : 'bg-cyan-500/90 shadow-[0_0_5px_#22d3ee] border border-cyan-900/50'
                } rounded-sm`} />
              </div>
            );
          })}

          {/* Food */}
          {!isGameOver && (
            <div
              className="absolute"
              style={{
                width: `${100 / gridSize}%`,
                height: `${100 / gridSize}%`,
                left: `${(food.x * 100) / gridSize}%`,
                top: `${(food.y * 100) / gridSize}%`,
              }}
            >
              <div className="w-full h-full bg-fuchsia-500 rounded-full shadow-[0_0_15px_#d946ef] animate-[pulse_1.5s_cubic-bezier(0.4,0,0.6,1)_infinite]" />
            </div>
          )}
        </div>
      </div>
      
      <div className="mt-8 flex gap-4 text-white">
        <kbd className="px-4 py-2 bg-gray-900 border border-cyan-900/50 rounded-sm text-xs font-mono text-gray-400 shadow-[0_2px_0_rgba(22,78,99,0.5)]">[W]</kbd>
        <kbd className="px-4 py-2 bg-gray-900 border border-cyan-900/50 rounded-sm text-xs font-mono text-gray-400 shadow-[0_2px_0_rgba(22,78,99,0.5)]">[A]</kbd>
        <kbd className="px-4 py-2 bg-gray-900 border border-cyan-900/50 rounded-sm text-xs font-mono text-gray-400 shadow-[0_2px_0_rgba(22,78,99,0.5)]">[S]</kbd>
        <kbd className="px-4 py-2 bg-gray-900 border border-cyan-900/50 rounded-sm text-xs font-mono text-gray-400 shadow-[0_2px_0_rgba(22,78,99,0.5)]">[D]</kbd>
      </div>
      <p className="mt-4 text-gray-500 font-mono text-[10px] uppercase tracking-widest text-center">
        SPACE to Pause
      </p>
    </div>
  );
}
