import React from 'react';
import { mockSongs, mockPlaylists } from '../data/mockData';
import { usePlayer } from '../context/PlayerContext';
import { useFavorites } from '../context/FavoritesContext';
import { Play, Music2, TrendingUp, Clock, Sparkles } from 'lucide-react';
import FavoriteButton from './FavoriteButton';
import './Home.css';

const Home = () => {
  const { dispatch } = usePlayer();
  const { state: favoritesState, dispatch: favoritesDispatch } = useFavorites();

  const handlePlaySong = (song, playlist, index) => {
    dispatch({
      type: 'SET_CURRENT_SONG',
      payload: { song, playlist, index }
    });
    dispatch({ type: 'SET_PLAYING', payload: true });
    
    // Add to recently played
    favoritesDispatch({ type: 'ADD_TO_RECENT', payload: song });
  };

  const featuredSongs = mockSongs.slice(0, 4);
  const trendingSongs = mockSongs.slice(2, 6);
  const recentlyPlayed = favoritesState.recentlyPlayed.slice(0, 6);

  return (
    <div className="home">
      <div className="home-container">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">
            <h1 className="hero-title">
              Welcome to <span className="gradient-text">MelodyFlow</span>
            </h1>
            <p className="hero-subtitle">
              Discover, play, and organize your favorite music in one beautiful place
            </p>
            <div className="hero-stats">
              <div className="stat-item">
                <Music2 className="stat-icon" />
                <span className="stat-number">{mockSongs.length}</span>
                <span className="stat-label">Songs</span>
              </div>
              <div className="stat-item">
                <TrendingUp className="stat-icon" />
                <span className="stat-number">{mockPlaylists.length}</span>
                <span className="stat-label">Playlists</span>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Songs */}
        <section className="featured-section">
          <h2 className="section-title">Featured Songs</h2>
          <div className="songs-grid">
            {featuredSongs.map((song, index) => (
              <div key={song.id} className="song-card">
                <div className="song-image-container">
                  <img src={song.image} alt={song.title} className="song-image" />
                  <button 
                    className="play-button"
                    onClick={() => handlePlaySong(song, mockSongs, index)}
                  >
                    <Play className="play-icon" />
                  </button>
                </div>
                <div className="song-info">
                  <h3 className="song-title">{song.title}</h3>
                  <p className="song-artist">{song.artist}</p>
                  <p className="song-duration">{song.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Trending Now */}
        <section className="trending-section">
          <h2 className="section-title">Trending Now</h2>
          <div className="trending-list">
            {trendingSongs.map((song, index) => (
              <div key={song.id} className="trending-item">
                <div className="trending-rank">#{index + 1}</div>
                <img src={song.image} alt={song.title} className="trending-image" />
                <div className="trending-info">
                  <h4 className="trending-title">{song.title}</h4>
                  <p className="trending-artist">{song.artist}</p>
                </div>
                <span className="trending-duration">{song.duration}</span>
                <button 
                  className="trending-play"
                  onClick={() => handlePlaySong(song, mockSongs, mockSongs.indexOf(song))}
                >
                  <Play className="trending-play-icon" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Playlists Preview */}
        <section className="playlists-section">
          <h2 className="section-title">Your Playlists</h2>
          <div className="playlists-grid">
            {mockPlaylists.map(playlist => (
              <div key={playlist.id} className="playlist-card">
                <img src={playlist.image} alt={playlist.name} className="playlist-image" />
                <div className="playlist-info">
                  <h3 className="playlist-name">{playlist.name}</h3>
                  <p className="playlist-description">{playlist.description}</p>
                  <p className="playlist-count">{playlist.songs.length} songs</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;