import React, { useState, useEffect } from 'react';
import { Search, X, Filter } from 'lucide-react';
import { mockSongs } from '../data/mockData';
import './SearchBar.css';

const SearchBar = ({ onResults, placeholder = "Search songs, artists, or albums..." }) => {
  const [query, setQuery] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [filters, setFilters] = useState({
    type: 'all', // 'all', 'title', 'artist', 'album'
    duration: 'all' // 'all', 'short', 'medium', 'long'
  });

  useEffect(() => {
    if (query.trim() === '') {
      onResults(mockSongs);
      return;
    }

    const filtered = mockSongs.filter(song => {
      const searchText = query.toLowerCase();
      let matches = false;

      switch (filters.type) {
        case 'title':
          matches = song.title.toLowerCase().includes(searchText);
          break;
        case 'artist':
          matches = song.artist.toLowerCase().includes(searchText);
          break;
        case 'album':
          matches = song.album.toLowerCase().includes(searchText);
          break;
        default:
          matches = song.title.toLowerCase().includes(searchText) ||
                   song.artist.toLowerCase().includes(searchText) ||
                   song.album.toLowerCase().includes(searchText);
      }

      if (!matches) return false;

      // Duration filter
      if (filters.duration !== 'all') {
        const [minutes] = song.duration.split(':').map(Number);
        switch (filters.duration) {
          case 'short':
            return minutes <= 3;
          case 'medium':
            return minutes > 3 && minutes <= 5;
          case 'long':
            return minutes > 5;
        }
      }

      return true;
    });

    onResults(filtered);
  }, [query, filters, onResults]);

  const handleClear = () => {
    setQuery('');
    setFilters({ type: 'all', duration: 'all' });
  };

  return (
    <div className={`search-bar-container ${isExpanded ? 'expanded' : ''}`}>
      <div className="search-input-wrapper">
        <Search className="search-icon" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsExpanded(true)}
          onBlur={() => setTimeout(() => setIsExpanded(false), 200)}
          placeholder={placeholder}
          className="search-input enhanced"
        />
        {query && (
          <button className="clear-search-btn" onClick={handleClear}>
            <X className="clear-icon" />
          </button>
        )}
        <button 
          className="filter-toggle-btn"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <Filter className="filter-icon" />
        </button>
      </div>

      {isExpanded && (
        <div className="search-filters">
          <div className="filter-group">
            <label className="filter-label">Search In:</label>
            <select
              value={filters.type}
              onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
              className="filter-select"
            >
              <option value="all">All Fields</option>
              <option value="title">Title Only</option>
              <option value="artist">Artist Only</option>
              <option value="album">Album Only</option>
            </select>
          </div>

          <div className="filter-group">
            <label className="filter-label">Duration:</label>
            <select
              value={filters.duration}
              onChange={(e) => setFilters(prev => ({ ...prev, duration: e.target.value }))}
              className="filter-select"
            >
              <option value="all">All Lengths</option>
              <option value="short">Short (≤ 3 min)</option>
              <option value="medium">Medium (3-5 min)</option>
              <option value="long">Long (> 5 min)</option>
            </select>
          </div>
        </div>
      )}

      {query && (
        <div className="search-stats">
          <span className="search-results-text">
            {mockSongs.filter(song => {
              const searchText = query.toLowerCase();
              return song.title.toLowerCase().includes(searchText) ||
                     song.artist.toLowerCase().includes(searchText) ||
                     song.album.toLowerCase().includes(searchText);
            }).length} results for "{query}"
          </span>
        </div>
      )}
    </div>
  );
};

export default SearchBar;