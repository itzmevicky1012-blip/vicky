import React, { useState } from 'react';
import { mockSongs } from '../data/mockData';
import { usePlayer } from '../context/PlayerContext';
import { Play, Search, Filter, Grid, List } from 'lucide-react';
import './Library.css';

const Library = () => {
  const { dispatch } = usePlayer();
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [sortBy, setSortBy] = useState('title'); // 'title', 'artist', 'duration'

  const handlePlaySong = (song, index) => {
    dispatch({
      type: 'SET_CURRENT_SONG',
      payload: { song, playlist: filteredSongs, index }
    });
    dispatch({ type: 'SET_PLAYING', payload: true });
  };

  const filteredSongs = mockSongs
    .filter(song => 
      song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      song.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
      song.album.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      if (sortBy === 'artist') return a.artist.localeCompare(b.artist);
      if (sortBy === 'duration') {
        const getDurationInSeconds = (duration) => {
          const [minutes, seconds] = duration.split(':').map(Number);
          return minutes * 60 + seconds;
        };
        return getDurationInSeconds(a.duration) - getDurationInSeconds(b.duration);
      }
      return 0;
    });

  return (
    <div className="library">
      <div className="library-container">
        <div className="library-header">
          <h1 className="library-title">Your Library</h1>
          <p className="library-subtitle">
            {mockSongs.length} songs in your collection
          </p>
        </div>

        <div className="library-controls">
          <div className="search-container">
            <Search className="search-icon" />
            <input
              type="text"
              placeholder="Search songs, artists, or albums..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="controls-right">
            <div className="sort-container">
              <Filter className="sort-icon" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option value="title">Sort by Title</option>
                <option value="artist">Sort by Artist</option>
                <option value="duration">Sort by Duration</option>
              </select>
            </div>
            
            <div className="view-toggle">
              <button
                className={`view-button ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
              >
                <Grid className="view-icon" />
              </button>
              <button
                className={`view-button ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
              >
                <List className="view-icon" />
              </button>
            </div>
          </div>
        </div>

        <div className="library-content">
          {filteredSongs.length === 0 ? (
            <div className="no-results">
              <p>No songs found matching your search.</p>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="songs-grid">
              {filteredSongs.map((song, index) => (
                <div key={song.id} className="song-card">
                  <div className="song-image-container">
                    <img src={song.image} alt={song.title} className="song-image" />
                    <button 
                      className="play-button"
                      onClick={() => handlePlaySong(song, index)}
                    >
                      <Play className="play-icon" />
                    </button>
                  </div>
                  <div className="song-info">
                    <h3 className="song-title">{song.title}</h3>
                    <p className="song-artist">{song.artist}</p>
                    <p className="song-album">{song.album}</p>
                    <p className="song-duration">{song.duration}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="songs-list">
              <div className="list-header">
                <div className="list-column">Title</div>
                <div className="list-column">Artist</div>
                <div className="list-column">Album</div>
                <div className="list-column">Duration</div>
                <div className="list-column">Action</div>
              </div>
              {filteredSongs.map((song, index) => (
                <div key={song.id} className="song-row">
                  <div className="song-cell">
                    <img src={song.image} alt={song.title} className="song-thumbnail" />
                    <span className="song-title-text">{song.title}</span>
                  </div>
                  <div className="song-cell">{song.artist}</div>
                  <div className="song-cell">{song.album}</div>
                  <div className="song-cell">{song.duration}</div>
                  <div className="song-cell">
                    <button 
                      className="list-play-button"
                      onClick={() => handlePlaySong(song, index)}
                    >
                      <Play className="list-play-icon" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Library;