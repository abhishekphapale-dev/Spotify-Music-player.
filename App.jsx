import React, { useState } from 'react';
import { Menu } from 'lucide-react';
import { MusicProvider } from './context/MusicContext';
import { Sidebar } from './components/Sidebar';
import { MainView } from './components/MainView';
import { PlayerBar } from './components/PlayerBar';

export default function App() {
  const [view, setView] = useState('library');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <MusicProvider>
      <div className="h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white flex flex-col overflow-hidden">
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between p-4 border-b border-white/10 bg-black/40 backdrop-blur-2xl">
          <button 
            onClick={() => setSidebarOpen(true)} 
            className="text-white"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
          <h1 className="text-xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
            Spotify
          </h1>
          <div className="w-6" />
        </div>

        {/* Main Layout */}
        <div className="flex-1 flex overflow-hidden">
          <Sidebar 
            view={view} 
            setView={setView} 
            sidebarOpen={sidebarOpen} 
            setSidebarOpen={setSidebarOpen} 
          />
          <main className="flex-1 overflow-y-auto pb-32 lg:pb-28">
            <MainView view={view} />
          </main>
        </div>

        {/* Player Bar */}
        <PlayerBar />
      </div>
    </MusicProvider>
  );
}
