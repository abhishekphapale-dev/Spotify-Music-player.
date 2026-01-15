import React from 'react';
import { Play, Pause, Heart } from 'lucide-react';
import { useMusicPlayer } from '../context/MusicContext';
import { formatTime } from '../utils/formatters';

export const TrackCard = ({ track, compact = false }) => {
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
      className={`
        group relative bg-white/5 backdrop-blur-xl rounded-lg p-4 cursor-pointer
        transition-all duration-300 border border-white/10
        hover:bg-white/10 hover:scale-105 hover:shadow-xl hover:shadow-green-500/20
      `}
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
