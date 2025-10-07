import React, { useState } from 'react';
import { mockPlaylists, mockSongs } from '../data/mockData';
import { usePlayer } from '../context/PlayerContext';
import { Play, Plus, Music, Trash2, Edit3 } from 'lucide-react';
import './Playlist.css';

const Playlist = () => {
  const { dispatch } = usePlayer();
  const [selectedPlaylist, setSelectedPlaylist] = useState(mockPlaylists[0]);

  const handlePlaySong = (song, playlist, index) => {
    dispatch({
      type: 'SET_CURRENT_SONG',
      payload: { song, playlist, index }
    });
    dispatch({ type: 'SET_PLAYING', payload: true });
  };

  const handlePlayPlaylist = (playlist) => {
    const playlistSongs = playlist.songs.map(songId => 
      mockSongs.find(song => song.id === songId)
    ).filter(Boolean);
    
    if (playlistSongs.length > 0) {
      handlePlaySong(playlistSongs[0], playlistSongs, 0);
    }
  };

  const getPlaylistSongs = (playlist) => {
    return playlist.songs.map(songId => 
      mockSongs.find(song => song.id === songId)
    ).filter(Boolean);
  };

  const selectedPlaylistSongs = getPlaylistSongs(selectedPlaylist);

  return (
    <div className="playlist">
      <div className="playlist-container">
        <div className="playlist-sidebar">
          <div className="sidebar-header">
            <h2 className="sidebar-title">Your Playlists</h2>
            <button className="create-playlist-btn">
              <Plus className="plus-icon" />
              New Playlist
            </button>
          </div>
          
          <div className="playlist-list">
            {mockPlaylists.map(playlist => (
              <div 
                key={playlist.id} 
                className={`playlist-item ${selectedPlaylist.id === playlist.id ? 'active' : ''}`}
                onClick={() => setSelectedPlaylist(playlist)}
              >
                <img src={playlist.image} alt={playlist.name} className="playlist-thumb" />
                <div className="playlist-item-info">
                  <h3 className="playlist-item-name">{playlist.name}</h3>
                  <p className="playlist-item-count">{playlist.songs.length} songs</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="playlist-main">
          <div className="playlist-header">
            <div className="playlist-cover">
              <img src={selectedPlaylist.image} alt={selectedPlaylist.name} className="cover-image" />
              <button 
                className="play-all-button"
                onClick={() => handlePlayPlaylist(selectedPlaylist)}
              >
                <Play className="play-all-icon" />
              </button>
            </div>
            
            <div className="playlist-info">
              <span className="playlist-type">Playlist</span>
              <h1 className="playlist-title">{selectedPlaylist.name}</h1>
              <p className="playlist-description">{selectedPlaylist.description}</p>
              <div className="playlist-stats">
                <span className="stat">{selectedPlaylist.songs.length} songs</span>
                <span className="stat-separator">•</span>
                <span className="stat">
                  {selectedPlaylistSongs.reduce((total, song) => {
                    const [minutes, seconds] = song.duration.split(':').map(Number);
                    return total + minutes * 60 + seconds;
                  }, 0) > 3600 ? 
                    `${Math.floor(selectedPlaylistSongs.reduce((total, song) => {
                      const [minutes, seconds] = song.duration.split(':').map(Number);
                      return total + minutes * 60 + seconds;
                    }, 0) / 3600)} hr ${Math.floor((selectedPlaylistSongs.reduce((total, song) => {
                      const [minutes, seconds] = song.duration.split(':').map(Number);
                      return total + minutes * 60 + seconds;
                    }, 0) % 3600) / 60)} min` :
                    `${Math.floor(selectedPlaylistSongs.reduce((total, song) => {
                      const [minutes, seconds] = song.duration.split(':').map(Number);
                      return total + minutes * 60 + seconds;
                    }, 0) / 60)} min`
                  }
                </span>
              </div>
              
              <div className="playlist-actions">
                <button className="action-btn primary">
                  <Play className="action-icon" />
                  Play All
                </button>
                <button className="action-btn secondary">
                  <Edit3 className="action-icon" />
                  Edit
                </button>
              </div>
            </div>
          </div>

          <div className="playlist-tracks">
            <div className="tracks-header">
              <div className="track-column">#</div>
              <div className="track-column">Title</div>
              <div className="track-column">Artist</div>
              <div className="track-column">Album</div>
              <div className="track-column">Duration</div>
              <div className="track-column">Actions</div>
            </div>
            
            <div className="tracks-list">
              {selectedPlaylistSongs.map((song, index) => (
                <div key={song.id} className="track-row">
                  <div className="track-cell track-number">
                    <span className="track-index">{index + 1}</span>
                    <button 
                      className="track-play-btn"
                      onClick={() => handlePlaySong(song, selectedPlaylistSongs, index)}
                    >
                      <Play className="track-play-icon" />
                    </button>
                  </div>
                  
                  <div className="track-cell track-title">
                    <img src={song.image} alt={song.title} className="track-thumbnail" />
                    <span className="track-name">{song.title}</span>
                  </div>
                  
                  <div className="track-cell">{song.artist}</div>
                  <div className="track-cell">{song.album}</div>
                  <div className="track-cell">{song.duration}</div>
                  
                  <div className="track-cell track-actions">
                    <button className="track-action-btn">
                      <Trash2 className="action-icon-small" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Playlist;