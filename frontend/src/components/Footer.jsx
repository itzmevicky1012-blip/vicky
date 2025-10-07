import React from 'react';
import { Music, Heart, Github, Linkedin, Mail, Twitter } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          {/* Brand Section */}
          <div className="footer-section brand-section">
            <div className="footer-brand">
              <Music className="footer-brand-icon" />
              <span className="footer-brand-text">MelodyFlow</span>
            </div>
            <p className="footer-description">
              Your ultimate music companion for discovering, organizing, and enjoying your favorite tracks.
            </p>
            <div className="footer-social">
              <a href="https://github.com" className="social-link" target="_blank" rel="noopener noreferrer">
                <Github className="social-icon" />
              </a>
              <a href="https://linkedin.com" className="social-link" target="_blank" rel="noopener noreferrer">
                <Linkedin className="social-icon" />
              </a>
              <a href="https://twitter.com" className="social-link" target="_blank" rel="noopener noreferrer">
                <Twitter className="social-icon" />
              </a>
              <a href="mailto:hello@melodyflow.com" className="social-link">
                <Mail className="social-icon" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h3 className="footer-section-title">Quick Links</h3>
            <ul className="footer-links">
              <li><a href="/" className="footer-link">Home</a></li>
              <li><a href="/library" className="footer-link">Library</a></li>
              <li><a href="/playlist" className="footer-link">Playlists</a></li>
              <li><a href="/about" className="footer-link">About</a></li>
            </ul>
          </div>

          {/* Features */}
          <div className="footer-section">
            <h3 className="footer-section-title">Features</h3>
            <ul className="footer-links">
              <li><a href="#" className="footer-link">Music Player</a></li>
              <li><a href="#" className="footer-link">Playlist Manager</a></li>
              <li><a href="#" className="footer-link">Audio Controls</a></li>
              <li><a href="#" className="footer-link">Search & Filter</a></li>
            </ul>
          </div>

          {/* Support */}
          <div className="footer-section">
            <h3 className="footer-section-title">Support</h3>
            <ul className="footer-links">
              <li><a href="#" className="footer-link">Help Center</a></li>
              <li><a href="#" className="footer-link">Documentation</a></li>
              <li><a href="#" className="footer-link">Contact Us</a></li>
              <li><a href="#" className="footer-link">Report Bug</a></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="copyright">
              <p>&copy; {currentYear} MelodyFlow. All rights reserved.</p>
            </div>
            <div className="made-with-love">
              <span>Made with</span>
              <Heart className="heart-icon" />
              <span>for music lovers</span>
            </div>
            <div className="footer-legal">
              <a href="#" className="legal-link">Privacy Policy</a>
              <span className="separator">•</span>
              <a href="#" className="legal-link">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;