import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Library, ListMusic, Info, Music, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <Music className="brand-icon" />
          <span className="brand-text">MelodyFlow</span>
        </div>
        
        <div className="navbar-center">
          <div className="navbar-links">
            <NavLink to="/" className="nav-link">
              <Home className="nav-icon" />
              <span>Home</span>
            </NavLink>
            <NavLink to="/library" className="nav-link">
              <Library className="nav-icon" />
              <span>Library</span>
            </NavLink>
            <NavLink to="/playlist" className="nav-link">
              <ListMusic className="nav-icon" />
              <span>Playlist</span>
            </NavLink>
            <NavLink to="/about" className="nav-link">
              <Info className="nav-icon" />
              <span>About</span>
            </NavLink>
          </div>
        </div>
        
        <div className="navbar-actions">
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === 'dark' ? <Sun className="theme-icon" /> : <Moon className="theme-icon" />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;