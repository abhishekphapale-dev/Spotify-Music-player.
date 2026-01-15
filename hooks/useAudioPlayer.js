import { useEffect, useRef } from 'react';

/**
 * Custom hook to manage audio playback
 * @param {Object} params - Hook parameters
 * @param {Object} params.currentTrack - Current track object
 * @param {boolean} params.isPlaying - Whether audio is playing
 * @param {number} params.volume - Volume level (0-1)
 * @param {boolean} params.isMuted - Whether audio is muted
 * @param {string} params.repeatMode - Repeat mode: 'off', 'one', 'all'
 * @param {Function} params.setCurrentTime - Setter for current time
 * @param {Function} params.setDuration - Setter for duration
 * @param {Function} params.playNext - Function to play next track
 * @returns {Object} Audio ref and seek function
 */
export const useAudioPlayer = ({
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

  // Handle volume changes
  useEffect(() => {
    const audio = audioRef.current;
    audio.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  // Handle audio events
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

  // Handle track changes
  useEffect(() => {
    const audio = audioRef.current;
    audio.src = currentTrack.audioUrl;
    audio.load();
    if (isPlaying) {
      audio.play().catch(err => console.error('Playback error:', err));
    }
  }, [currentTrack, isPlaying]);

  // Handle play/pause state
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
