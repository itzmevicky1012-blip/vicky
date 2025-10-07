import React, { useState } from 'react';
import { usePlayer } from '../context/PlayerContext';
import { Play, X, Shuffle, List, Music } from 'lucide-react';
import './Queue.css';

const Queue = ({ isOpen, onClose }) => {
  const { state, dispatch } = usePlayer();
  const [isShuffled, setIsShuffled] = useState(false);

  if (!isOpen) return null;

  const handlePlayFromQueue = (song, index) => {
    dispatch({
      type: 'SET_CURRENT_SONG',
      payload: { song, playlist: state.playlist, index }
    });
    dispatch({ type: 'SET_PLAYING', payload: true });
  };

  const handleRemoveFromQueue = (index) => {
    const newPlaylist = state.playlist.filter((_, i) => i !== index);
    const newIndex = index <= state.currentIndex 
      ? Math.max(0, state.currentIndex - 1)
      : state.currentIndex;
      
    dispatch({
      type: 'SET_CURRENT_SONG',
      payload: { 
        song: newPlaylist[newIndex], 
        playlist: newPlaylist, 
        index: newIndex 
      }
    });
  };

  const handleShuffle = () => {
    setIsShuffled(!isShuffled);
    // TODO: Implement shuffle logic in player context
  };

  const handleClearQueue = () => {
    dispatch({
      type: 'SET_CURRENT_SONG',
      payload: { song: null, playlist: [], index: 0 }
    });
  };

  const upNext = state.playlist.slice(state.currentIndex + 1);
  const previousSongs = state.playlist.slice(0, state.currentIndex);

  return (
    <div className="queue-overlay">
      <div className="queue-container">
        <div className="queue-header">
          <div className="queue-title-section">
            <List className="queue-icon" />
            <h2 className="queue-title">Play Queue</h2>
          </div>
          <div className="queue-actions">
            <button 
              className={`shuffle-btn ${isShuffled ? 'active' : ''}`}
              onClick={handleShuffle}
              title="Shuffle Queue"
            >
              <Shuffle className="action-icon" />
            </button>
            <button 
              className="clear-btn"
              onClick={handleClearQueue}
              title="Clear Queue"
            >
              Clear All
            </button>
            <button className="close-btn" onClick={onClose} title="Close Queue">
              <X className="close-icon" />
            </button>
          </div>
        </div>

        <div className="queue-content">
          {state.currentSong && (
            <div className="now-playing-section">
              <h3 className="section-title">Now Playing</h3>
              <div className="current-song">
                <img 
                  src={state.currentSong.image} 
                  alt={state.currentSong.title}
                  className="current-song-image"
                />
                <div className="current-song-info">
                  <h4 className="current-song-title">{state.currentSong.title}</h4>
                  <p className="current-song-artist">{state.currentSong.artist}</p>
                </div>
                <div className="playing-indicator">
                  <div className="sound-bars">
                    <div className="bar"></div>
                    <div className="bar"></div>
                    <div className="bar"></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {upNext.length > 0 && (
            <div className="up-next-section">
              <h3 className="section-title">Up Next ({upNext.length})</h3>
              <div className="queue-list">
                {upNext.map((song, index) => {
                  const actualIndex = state.currentIndex + 1 + index;
                  return (
                    <div key={`next-${song.id}-${actualIndex}`} className="queue-item">
                      <div className="queue-number">{index + 1}</div>
                      <img src={song.image} alt={song.title} className="queue-song-image" />
                      <div className="queue-song-info">
                        <h4 className="queue-song-title">{song.title}</h4>
                        <p className="queue-song-artist">{song.artist}</p>
                      </div>
                      <span className="queue-song-duration">{song.duration}</span>
                      <div className="queue-item-actions">
                        <button 
                          className="queue-play-btn"
                          onClick={() => handlePlayFromQueue(song, actualIndex)}
                          title="Play Now"
                        >
                          <Play className="queue-play-icon" />
                        </button>
                        <button 
                          className="queue-remove-btn"
                          onClick={() => handleRemoveFromQueue(actualIndex)}
                          title="Remove from Queue"
                        >
                          <X className="queue-remove-icon" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {previousSongs.length > 0 && (
            <div className="history-section">
              <h3 className="section-title">Recently Played ({previousSongs.length})</h3>
              <div className="queue-list">
                {previousSongs.reverse().map((song, index) => {
                  const actualIndex = previousSongs.length - 1 - index;
                  return (
                    <div key={`prev-${song.id}-${actualIndex}`} className="queue-item history-item">
                      <div className="queue-number">-</div>
                      <img src={song.image} alt={song.title} className="queue-song-image" />
                      <div className="queue-song-info">
                        <h4 className="queue-song-title">{song.title}</h4>
                        <p className="queue-song-artist">{song.artist}</p>
                      </div>
                      <span className="queue-song-duration">{song.duration}</span>
                      <div className="queue-item-actions">
                        <button 
                          className="queue-play-btn"
                          onClick={() => handlePlayFromQueue(song, actualIndex)}
                          title="Play Again"
                        >
                          <Play className="queue-play-icon" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {state.playlist.length === 0 && (
            <div className="empty-queue">
              <Music className="empty-icon" />
              <h3 className="empty-title">Your queue is empty</h3>
              <p className="empty-message">
                Start playing a song or add songs to your queue to see them here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Queue;