import React from 'react';
import { Grid, Search, X } from 'lucide-react';
import { useMusicPlayer } from '../context/MusicContext';

export const Sidebar = ({ view, setView, sidebarOpen, setSidebarOpen }) => {
  const { playlists } = useMusicPlayer();

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      <div className={`
        fixed lg:relative inset-y-0 left-0 z-50
        w-64 bg-black/40 backdrop-blur-2xl border-r border-white/10
        flex flex-col transform transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
            Spotify
          </h1>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-white/60 hover:text-white"
          >
            <X size={24} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <button
            onClick={() => {
              setView('library');
              setSidebarOpen(false);
            }}
            className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
              view === 'library'
                ? 'bg-white/10 text-white'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            <div className="flex items-center gap-3">
              <Grid size={20} />
              <span className="font-medium">Library</span>
            </div>
          </button>

          <button
            onClick={() => {
              setView('search');
              setSidebarOpen(false);
            }}
            className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
              view === 'search'
                ? 'bg-white/10 text-white'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            <div className="flex items-center gap-3">
              <Search size={20} />
              <span className="font-medium">Search</span>
            </div>
          </button>

          <div className="pt-4">
            <div className="px-4 py-2 text-xs font-semibold text-white/40 uppercase tracking-wider">
              Playlists
            </div>
            {playlists.map(playlist => (
              <button
                key={playlist.id}
                onClick={() => {
                  setView(`playlist-${playlist.id}`);
                  setSidebarOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                  view === `playlist-${playlist.id}`
                    ? 'bg-white/10 text-white'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div 
                    className="w-10 h-10 rounded flex items-center justify-center text-white font-bold flex-shrink-0"
                    style={{ backgroundColor: playlist.color }}
                  >
                    {playlist.name[0]}
                  </div>
                  <span className="font-medium truncate">{playlist.name}</span>
                </div>
              </button>
            ))}
          </div>
        </nav>
      </div>
    </>
  );
};
