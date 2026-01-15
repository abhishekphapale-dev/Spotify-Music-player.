import React, { useState } from 'react';
import { Grid, List, Search } from 'lucide-react';
import { useMusicPlayer } from '../context/MusicContext';
import { sampleTracks } from '../data/sampleData';
import { TrackCard } from './TrackCard';

export const MainView = ({ view }) => {
  const { queue, playlists } = useMusicPlayer();
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTracks = queue.filter(track =>
    track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    track.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
    track.album.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderPlaylistView = (playlistId) => {
    const playlist = playlists.find(p => p.id === playlistId);
    if (!playlist) return null;

    const playlistTracks = sampleTracks.filter(t => playlist.tracks.includes(t.id));

    return (
      <div className="p-6 lg:p-8">
        <div className="flex items-end gap-6 mb-8">
          <div 
            className="w-48 h-48 rounded-lg shadow-2xl flex items-center justify-center text-6xl font-bold text-white flex-shrink-0"
            style={{ backgroundColor: playlist.color }}
          >
            {playlist.name[0]}
          </div>
          <div>
            <div className="text-sm font-semibold text-white/60 uppercase mb-2">Playlist</div>
            <h1 className="text-3xl lg:text-5xl font-bold text-white mb-4">{playlist.name}</h1>
            <div className="text-white/60">{playlistTracks.length} songs</div>
          </div>
        </div>
        <div className="space-y-1">
          {playlistTracks.map(track => (
            <TrackCard key={track.id} track={track} compact />
          ))}
        </div>
      </div>
    );
  };

  if (view.startsWith('playlist-')) {
    const playlistId = parseInt(view.split('-')[1]);
    return renderPlaylistView(playlistId);
  }

  if (view === 'search') {
    return (
      <div className="p-6 lg:p-8">
        <div className="mb-8">
          <div className="relative max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
            <input
              type="text"
              placeholder="Search songs, artists, albums..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-full py-3 pl-12 pr-4 text-white placeholder-white/40 focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/20"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filteredTracks.map(track => (
            <TrackCard key={track.id} track={track} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-white">Your Library</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === 'grid' ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white'
            }`}
          >
            <Grid size={20} />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === 'list' ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white'
            }`}
          >
            <List size={20} />
          </button>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {queue.map(track => (
            <TrackCard key={track.id} track={track} />
          ))}
        </div>
      ) : (
        <div className="space-y-1">
          {queue.map(track => (
            <TrackCard key={track.id} track={track} compact />
          ))}
        </div>
      )}
    </div>
  );
};
