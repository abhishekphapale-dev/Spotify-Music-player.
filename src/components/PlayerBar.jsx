import React from 'react';
import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Volume2, VolumeX, Heart } from 'lucide-react';
import { useMusicPlayer } from '../context/MusicContext';
import { formatTime } from '../utils/formatters';

export const PlayerBar = () => {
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
        {/* Progress Bar */}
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

        {/* Controls */}
        <div className="flex items-center justify-between gap-4">
          {/* Track Info */}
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

          {/* Playback Controls */}
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-4">
              <button
                onClick={toggleShuffle}
                className={`transition-all ${shuffleMode ? 'text-green-400' : 'text-white/60 hover:text-white'}`}
                aria-label="Toggle shuffle"
              >
                <Shuffle size={18} />
              </button>
              <button
                onClick={playPrevious}
                className="text-white/80 hover:text-white transition-colors hover:scale-110"
                aria-label="Previous track"
              >
                <SkipBack size={20} fill="currentColor" />
              </button>
              <button
                onClick={togglePlay}
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
                aria-label={isPlaying ? 'Pause' : 'Play'}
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
                aria-label="Next track"
              >
                <SkipForward size={20} fill="currentColor" />
              </button>
              <button
                onClick={toggleRepeat}
                className={`transition-all relative ${repeatMode !== 'off' ? 'text-green-400' : 'text-white/60 hover:text-white'}`}
                aria-label="Toggle repeat"
              >
                <Repeat size={18} />
                {repeatMode === 'one' && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full flex items-center justify-center text-[8px] font-bold text-black">1</span>
                )}
              </button>
            </div>
          </div>

          {/* Volume Control */}
          <div className="hidden lg:flex items-center gap-2 flex-1 justify-end">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="text-white/60 hover:text-white transition-colors"
              aria-label={isMuted ? 'Unmute' : 'Mute'}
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
