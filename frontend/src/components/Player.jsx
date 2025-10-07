import React, { useRef, useEffect, useState } from 'react';
import { usePlayer } from '../context/PlayerContext';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Shuffle, Repeat, List, Heart } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';
import Queue from './Queue';
import FavoriteButton from './FavoriteButton';
import './Player.css';

const Player = () => {
  const { state, dispatch } = usePlayer();
  const { state: favoritesState } = useFavorites();
  const audioRef = useRef();
  const [isShuffle, setIsShuffle] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showQueue, setShowQueue] = useState(false);
  const [isFullWidth, setIsFullWidth] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => {
      dispatch({ type: 'SET_TIME', payload: audio.currentTime });
    };

    const updateDuration = () => {
      dispatch({ type: 'SET_DURATION', payload: audio.duration });
    };

    const handleEnded = () => {
      if (isRepeat) {
        audio.currentTime = 0;
        audio.play();
      } else {
        handleNext();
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
  }, [dispatch, isRepeat]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !state.currentSong) return;

    audio.src = state.currentSong.audioUrl;
    audio.volume = state.volume;

    if (state.isPlaying) {
      audio.play().catch(console.error);
    } else {
      audio.pause();
    }
  }, [state.currentSong, state.isPlaying, state.volume]);

  const togglePlay = () => {
    if (!state.currentSong) return;
    dispatch({ type: 'TOGGLE_PLAY' });
  };

  const handleNext = () => {
    if (state.playlist.length === 0) return;
    
    if (isShuffle) {
      const randomIndex = Math.floor(Math.random() * state.playlist.length);
      const randomSong = state.playlist[randomIndex];
      dispatch({
        type: 'SET_CURRENT_SONG',
        payload: { song: randomSong, playlist: state.playlist, index: randomIndex }
      });
    } else {
      dispatch({ type: 'NEXT_SONG' });
    }
  };

  const handlePrev = () => {
    if (state.playlist.length === 0) return;
    
    if (audioRef.current && audioRef.current.currentTime > 3) {
      audioRef.current.currentTime = 0;
    } else {
      dispatch({ type: 'PREV_SONG' });
    }
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio || !state.duration) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const newTime = (clickX / width) * state.duration;
    
    audio.currentTime = newTime;
    dispatch({ type: 'SET_TIME', payload: newTime });
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    dispatch({ type: 'SET_VOLUME', payload: newVolume });
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    dispatch({ type: 'SET_VOLUME', payload: newMuted ? 0 : 0.7 });
  };

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = state.duration ? (state.currentTime / state.duration) * 100 : 0;

  if (!state.currentSong) {
    return (
      <div className="player player-empty">
        <div className="player-container">
          <div className="empty-content">
            <p className="empty-message">Select a song to start playing</p>
            <button 
              className="queue-toggle empty"
              onClick={() => setShowQueue(true)}
              title="View Queue"
            >
              <List className="queue-icon" />
              <span>Queue</span>
            </button>
          </div>
        </div>
        <Queue isOpen={showQueue} onClose={() => setShowQueue(false)} />
      </div>
    );
  }

  return (
    <div className={`player ${isFullWidth ? 'full-width' : ''}`}>
      <audio ref={audioRef} />
      
      <div className="player-container">
        {/* Song Info */}
        <div className="player-info">
          <img 
            src={state.currentSong.image} 
            alt={state.currentSong.title}
            className="player-image"
            onClick={() => setIsFullWidth(!isFullWidth)}
          />
          <div className="player-text">
            <div className="song-details">
              <h3 className="player-title">{state.currentSong.title}</h3>
              <p className="player-artist">{state.currentSong.artist}</p>
            </div>
            <FavoriteButton songId={state.currentSong.id} className="player-favorite" />
          </div>
        </div>

        {/* Controls */}
        <div className="player-controls">
          <div className="control-buttons">
            <button 
              className={`control-button ${isShuffle ? 'active' : ''}`}
              onClick={() => setIsShuffle(!isShuffle)}
            >
              <Shuffle className="control-icon" />
            </button>
            
            <button className="control-button" onClick={handlePrev}>
              <SkipBack className="control-icon" />
            </button>
            
            <button className="play-button" onClick={togglePlay}>
              {state.isPlaying ? (
                <Pause className="play-icon" />
              ) : (
                <Play className="play-icon" />
              )}
            </button>
            
            <button className="control-button" onClick={handleNext}>
              <SkipForward className="control-icon" />
            </button>
            
            <button 
              className={`control-button ${isRepeat ? 'active' : ''}`}
              onClick={() => setIsRepeat(!isRepeat)}
            >
              <Repeat className="control-icon" />
            </button>
          </div>

          <div className="progress-container">
            <span className="time-display">{formatTime(state.currentTime)}</span>
            <div className="progress-bar" onClick={handleSeek}>
              <div className="progress-track">
                <div 
                  className="progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
            <span className="time-display">{formatTime(state.duration)}</span>
          </div>
        </div>

        {/* Volume & Queue Control */}
        <div className="player-extras">
          <button 
            className="queue-toggle"
            onClick={() => setShowQueue(true)}
            title="View Queue"
          >
            <List className="queue-icon" />
          </button>
          
          <div className="player-volume">
            <button className="volume-button" onClick={toggleMute}>
              {isMuted || state.volume === 0 ? (
                <VolumeX className="volume-icon" />
              ) : (
                <Volume2 className="volume-icon" />
              )}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={state.volume}
              onChange={handleVolumeChange}
              className="volume-slider"
            />
          </div>
        </div>
      </div>
      
      <Queue isOpen={showQueue} onClose={() => setShowQueue(false)} />
      
      {/* Keyboard shortcuts indicator */}
      <div className="keyboard-shortcuts">
        <span className="shortcut-text">Press Space to play/pause, ← → for tracks, ↑ ↓ for volume</span>
      </div>
    </div>
  );
};

export default Player;