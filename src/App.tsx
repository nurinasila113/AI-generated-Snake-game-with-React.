import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  return (
    <div className="flex flex-col min-h-screen bg-[#050505] text-white font-sans p-4 lg:p-8 overflow-x-hidden tear-effect">
      <div className="scanlines"></div>
      <div className="noise"></div>
      
      {/* Header Section */}
      <header className="flex flex-col md:flex-row justify-between items-end border-b border-cyan-900/50 pb-6 mb-8 w-full max-w-[1200px] mx-auto gap-4">
        <div>
          <h1 
            data-text="Neon Serpent" 
            className="text-6xl md:text-7xl font-glitch tracking-widest text-[#0ff] glitch-effect uppercase"
          >
            Neon Serpent
          </h1>
          <p className="text-xs uppercase tracking-[0.4em] text-cyan-500 font-digital opacity-80 mt-2">
            Neural Audio-Sync Simulation
          </p>
        </div>
      </header>

      {/* Main Viewport */}
      <main className="flex-1 w-full max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Center: Snake Game Grid */}
        <section className="lg:col-span-7 xl:col-span-8 flex flex-col items-center justify-start relative">
          <SnakeGame />
        </section>

        {/* Right Sidebar: Music Controls & Meta */}
        <section className="lg:col-span-5 xl:col-span-4 flex flex-col gap-6">
          <MusicPlayer />
        </section>

      </main>

      {/* Footer Bar */}
      <footer className="w-full max-w-[1200px] mx-auto mt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] uppercase tracking-[0.4em] text-gray-600 border-t border-white/5 pt-4 gap-2">
        <span>AES-256 ENCRYPTED FEED</span>
        <span className="text-cyan-900">TERMINAL ID: 882-X9-C</span>
        <span>© 2026 SYNTHWAVE SYSTEMS</span>
      </footer>
    </div>
  );
}
