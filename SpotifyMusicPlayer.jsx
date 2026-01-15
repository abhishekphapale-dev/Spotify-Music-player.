import React, { useState, useEffect, useRef, createContext, useContext } from 'react';
import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Volume2, VolumeX, Heart, Grid, List, Search, Menu, X } from 'lucide-react';

// ============================================================================
// UTILITIES
// ============================================================================

const formatTime = (seconds) => {
  if (isNaN(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

// ============================================================================
// DATA
// ============================================================================

const sampleTracks = [
  {
    id: 1,
    title: "Midnight Dreams",
    artist: "Luna Eclipse",
    album: "Nocturnal Vibes",
    duration: 245,
    artwork: "https://images.unsplash.com/photo-1614149162883-504ce4d13909?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: 2,
    title: "Electric Soul",
    artist: "Neon Waves",
    album: "Synthwave Collection",
    duration: 198,
    artwork: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: 3,
    title: "Ocean Breeze",
    artist: "Coastal Drift",
    album: "Summer Waves",
    duration: 212,
    artwork: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  },
  {
    id: 4,
    title: "Urban Rhythm",
    artist: "City Lights",
    album: "Metropolitan Beats",
    duration: 189,
    artwork: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
  },
  {
    id: 5,
    title: "Starlight Serenade",
    artist: "Cosmic Dreams",
    album: "Galaxy Sessions",
    duration: 267,
    artwork: "https://images.unsplash.com/photo-1619983081563-430f63602796?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
  },
  {
    id: 6,
    title: "Thunder Road",
    artist: "Storm Chasers",
    album: "Wild Skies",
    duration: 234,
    artwork: "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=400&h=400&fit=crop",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
  }
];

const samplePlaylists = [
  { id: 1, name: "Chill Vibes", tracks: [1, 3, 5], color: "#1DB954" },
  { id: 2, name: "Workout Mix", tracks: [2, 4, 6], color: "#E13300" },
  { id: 3, name: "Focus Flow", tracks: [1, 2, 3], color: "#509BF5" }
];

// ============================================================================
// CUSTOM HOOKS
// ============================================================================

const useAudioPlayer = ({
  currentTrack,
  isPlaying,
  volume,
  isMuted,
  repeatMode,
  setCurrentTime,
  setDuration,
  playNext
}) => {
  const audioRef = useRef(new Audio());

  useEffect(() => {
    const audio = audioRef.current;
    audio.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  useEffect(() => {
    const audio = audioRef.current;
    
    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const handleEnded = () => {
      if (repeatMode === 'one') {
        audio.currentTime = 0;
        audio.play();
      } else {
        playNext();
      }
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [repeatMode, setCurrentTime, setDuration, playNext]);

  useEffect(() => {
    const audio = audioRef.current;
    audio.src = currentTrack.audioUrl;
    audio.load();
    if (isPlaying) {
      audio.play().catch(err => console.error('Playback error:', err));
    }
  }, [currentTrack]);

  useEffect(() => {
    const audio = audioRef.current;
    if (isPlaying) {
      audio.play().catch(err => console.error('Playback error:', err));
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  const seek = (time) => {
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  };

  return { audioRef, seek };
};

// ============================================================================
// CONTEXT
// ============================================================================

const MusicContext = createContext();

const useMusicPlayer = () => {
  const context = useContext(MusicContext);
  if (!context) throw new Error('useMusicPlayer must be used within MusicProvider');
  return context;
};

const MusicProvider = ({ children }) => {
  const [currentTrack, setCurrentTrack] = useState(sampleTracks[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [queue, setQueue] = useState(sampleTracks);
  const [shuffleMode, setShuffleMode] = useState(false);
  const [repeatMode, setRepeatMode] = useState('off');
  const [likedTracks, setLikedTracks] = useState(new Set([1, 3]));
  const [playlists, setPlaylists] = useState(samplePlaylists);

  const playNext = () => {
    const currentIndex = queue.findIndex(t => t.id === currentTrack.id);
    const nextIndex = (currentIndex + 1) % queue.length;
    playTrack(queue[nextIndex]);
  };

  const playPrevious = () => {
    if (currentTime > 3) {
      seek(0);
    } else {
      const currentIndex = queue.findIndex(t => t.id === currentTrack.id);
      const prevIndex = currentIndex === 0 ? queue.length - 1 : currentIndex - 1;
      playTrack(queue[prevIndex]);
    }
  };

  const playTrack = (track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
  };

  const togglePlay = () => setIsPlaying(!isPlaying);

  const toggleLike = (trackId) => {
    setLikedTracks(prev => {
      const newSet = new Set(prev);
      if (newSet.has(trackId)) {
        newSet.delete(trackId);
      } else {
        newSet.add(trackId);
      }
      return newSet;
    });
  };

  const toggleShuffle = () => {
    setShuffleMode(!shuffleMode);
    if (!shuffleMode) {
      const shuffled = [...queue].sort(() => Math.random() - 0.5);
      setQueue(shuffled);
    } else {
      setQueue(sampleTracks);
    }
  };

  const toggleRepeat = () => {
    const modes = ['off', 'all', 'one'];
    const currentIndex = modes.indexOf(repeatMode);
    setRepeatMode(modes[(currentIndex + 1) % modes.length]);
  };

  const { seek } = useAudioPlayer({
    currentTrack,
    isPlaying,
    volume,
    isMuted,
    repeatMode,
    setCurrentTime,
    setDuration,
    playNext
  });

  return (
    <MusicContext.Provider value={{
      currentTrack,
      isPlaying,
      currentTime,
      duration,
      volume,
      isMuted,
      queue,
      shuffleMode,
      repeatMode,
      likedTracks,
      playlists,
      togglePlay,
      playTrack,
      playNext,
      playPrevious,
      seek,
      setVolume,
      setIsMuted,
      toggleLike,
      toggleShuffle,
      toggleRepeat
    }}>
      {children}
    </MusicContext.Provider>
  );
};

// ============================================================================
// COMPONENTS
// ============================================================================

const TrackCard = ({ track, compact = false }) => {
  const { playTrack, currentTrack, isPlaying, toggleLike, likedTracks } = useMusicPlayer();
  const isCurrentTrack = currentTrack.id === track.id;
  const isLiked = likedTracks.has(track.id);

  if (compact) {
    return (
      <div 
        onClick={() => playTrack(track)}
        className={`
          group flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all
          ${isCurrentTrack ? 'bg-white/10' : 'hover:bg-white/5'}
        `}
      >
        <div className="relative w-12 h-12 flex-shrink-0">
          <img src={track.artwork} alt={track.title} className="w-full h-full object-cover rounded" />
          {isCurrentTrack && (
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm rounded flex items-center justify-center">
              {isPlaying ? (
                <div className="flex gap-0.5">
                  <div className="w-1 h-3 bg-green-400 animate-pulse" style={{ animationDelay: '0s' }} />
                  <div className="w-1 h-4 bg-green-400 animate-pulse" style={{ animationDelay: '0.2s' }} />
                  <div className="w-1 h-3 bg-green-400 animate-pulse" style={{ animationDelay: '0.4s' }} />
                </div>
              ) : (
                <Play size={16} className="text-white" fill="white" />
              )}
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className={`font-medium truncate ${isCurrentTrack ? 'text-green-400' : 'text-white'}`}>
            {track.title}
          </div>
          <div className="text-sm text-white/60 truncate">{track.artist}</div>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleLike(track.id);
          }}
          className="opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Heart 
            size={18} 
            className={isLiked ? 'text-green-400 fill-green-400' : 'text-white/60 hover:text-white'} 
          />
        </button>
        <div className="text-sm text-white/40">{formatTime(track.duration)}</div>
      </div>
    );
  }

  return (
    <div 
      onClick={() => playTrack(track)}
      className="group relative bg-white/5 backdrop-blur-xl rounded-lg p-4 cursor-pointer transition-all duration-300 border border-white/10 hover:bg-white/10 hover:scale-105 hover:shadow-xl hover:shadow-green-500/20"
    >
      <div className="relative mb-3 aspect-square">
        <img 
          src={track.artwork} 
          alt={track.title}
          className="w-full h-full object-cover rounded-md"
        />
        <div className={`
          absolute inset-0 bg-black/40 backdrop-blur-sm rounded-md flex items-center justify-center
          transition-opacity duration-300
          ${isCurrentTrack && isPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}
        `}>
          {isCurrentTrack && isPlaying ? (
            <Pause size={40} className="text-white drop-shadow-lg" fill="white" />
          ) : (
            <Play size={40} className="text-white drop-shadow-lg" fill="white" />
          )}
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleLike(track.id);
          }}
          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Heart 
            size={20} 
            className={isLiked ? 'text-green-400 fill-green-400' : 'text-white hover:scale-110 transition-transform'} 
          />
        </button>
      </div>
      <h3 className={`font-semibold truncate mb-1 ${isCurrentTrack ? 'text-green-400' : 'text-white'}`}>
        {track.title}
      </h3>
      <p className="text-sm text-white/60 truncate">{track.artist}</p>
    </div>
  );
};

const Sidebar = ({ view, setView, sidebarOpen, setSidebarOpen }) => {
  const { playlists } = useMusicPlayer();

  return (
    <>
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

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <button
            onClick={() => {
              setView('library');
              setSidebarOpen(false);
            }}
            className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
              view === 'library' ? 'bg-white/10 text-white' : 'text-white/60 hover:text-white hover:bg-white/5'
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
              view === 'search' ? 'bg-white/10 text-white' : 'text-white/60 hover:text-white hover:bg-white/5'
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
                  view === `playlist-${playlist.id}` ? 'bg-white/10 text-white' : 'text-white/60 hover:text-white hover:bg-white/5'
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

const MainView = ({ view }) => {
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

const PlayerBar = () => {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    shuffleMode,
    repeatMode,
    togglePlay,
    playNext,
    playPrevious,
    seek,
    setVolume,
    setIsMuted,
    toggleLike,
    likedTracks,
    toggleShuffle,
    toggleRepeat
  } = useMusicPlayer();

  const isLiked = likedTracks.has(currentTrack.id);

  const handleProgressClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    seek(percent * duration);
  };

  const handleVolumeChange = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    const newVolume = Math.max(0, Math.min(1, percent));
    setVolume(newVolume);
    if (isMuted && newVolume > 0) setIsMuted(false);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black/60 backdrop-blur-2xl border-t border-white/10 z-30">
      <div className="px-4 py-3">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs text-white/60 w-10 text-right">{formatTime(currentTime)}</span>
          <div 
            className="flex-1 h-1 bg-white/20 rounded-full overflow-hidden group cursor-pointer relative"
            onClick={handleProgressClick}
          >
            <div 
              className="h-full bg-gradient-to-r from-green-400 to-emerald-500 relative pointer-events-none"
              style={{ width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg" />
            </div>
          </div>
          <span className="text-xs text-white/60 w-10">{formatTime(duration)}</span>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <img 
              src={currentTrack.artwork} 
              alt={currentTrack.title}
              className="w-14 h-14 rounded object-cover shadow-lg flex-shrink-0"
            />
            <div className="min-w-0 flex-1">
              <div className="font-semibold text-white truncate">{currentTrack.title}</div>
              <div className="text-sm text-white/60 truncate">{currentTrack.artist}</div>
            </div>
            <button
              onClick={() => toggleLike(currentTrack.id)}
              className="hidden sm:block flex-shrink-0"
            >
              <Heart 
                size={20} 
                className={`transition-all ${isLiked ? 'text-green-400 fill-green-400 scale-110' : 'text-white/60 hover:text-white hover:scale-110'}`}
              />
            </button>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-4">
              <button
                onClick={toggleShuffle}
                className={`transition-all ${shuffleMode ? 'text-green-400' : 'text-white/60 hover:text-white'}`}
              >
                <Shuffle size={18} />
              </button>
              <button
                onClick={playPrevious}
                className="text-white/80 hover:text-white transition-colors hover:scale-110"
              >
                <SkipBack size={20} fill="currentColor" />
              </button>
              <button
                onClick={togglePlay}
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
              >
                {isPlaying ? (
                  <Pause size={20} className="text-black" />
                ) : (
                  <Play size={20} className="text-black ml-0.5" fill="black" />
                )}
              </button>
              <button
                onClick={playNext}
                className="text-white/80 hover:text-white transition-colors hover:scale-110"
              >
                <SkipForward size={20} fill="currentColor" />
              </button>
              <button
                onClick={toggleRepeat}
                className={`transition-all relative ${repeatMode !== 'off' ? 'text-green-400' : 'text-white/60 hover:text-white'}`}
              >
                <Repeat size={18} />
                {repeatMode === 'one' && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full flex items-center justify-center text-[8px] font-bold text-black">1</span>
                )}
              </button>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-2 flex-1 justify-end">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="text-white/60 hover:text-white transition-colors"
            >
              {isMuted || volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>
            <div 
              className="w-24 h-1 bg-white/20 rounded-full overflow-hidden group cursor-pointer relative"
              onClick={handleVolumeChange}
            >
              <div 
                className="h-full bg-white relative pointer-events-none"
                style={{ width: `${isMuted ? 0 : volume * 100}%` }}
              >
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN APP
// ============================================================================

export default function SpotifyMusicPlayer() {
  const [view, setView] = useState('library');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <MusicProvider>
      <div className="h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white flex flex-col overflow-hidden">
        <div className="lg:hidden flex items-center justify-between p-4 border-b border-white/10 bg-black/40 backdrop-blur-2xl">
          <button onClick={() => setSidebarOpen(true)} className="text-white">
            <Menu size={24} />
          </button>
          <h1 className="text-xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
            Spotify
          </h1>
          <div className="w-6" />
        </div>

        <div className="flex-1 flex overflow-hidden">
          <Sidebar view={view} setView={setView} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
          <main className="flex-1 overflow-y-auto pb-32 lg:pb-28">
            <MainView view={view} />
          </main>
        </div>

        <PlayerBar />
      </div>
    </MusicProvider>
  );
}
