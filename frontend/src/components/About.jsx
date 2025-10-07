import React from 'react';
import { Music, Heart, Code, Github, Linkedin, Mail, Star, Headphones, Users } from 'lucide-react';
import './About.css';

const About = () => {
  const features = [
    {
      icon: <Headphones className="feature-icon" />,
      title: "High-Quality Audio",
      description: "Crystal clear sound with advanced audio processing for the best listening experience."
    },
    {
      icon: <Users className="feature-icon" />,
      title: "Social Features",
      description: "Share your favorite tracks and discover new music through community recommendations."
    },
    {
      icon: <Star className="feature-icon" />,
      title: "Smart Playlists",
      description: "AI-powered playlist generation based on your listening habits and preferences."
    }
  ];

  const stats = [
    { label: "Active Users", value: "50K+" },
    { label: "Songs Played", value: "2M+" },
    { label: "Playlists Created", value: "100K+" },
    { label: "Hours Streamed", value: "500K+" }
  ];

  return (
    <div className="about">
      <div className="about-container">
        {/* Hero Section */}
        <section className="about-hero">
          <div className="hero-content">
            <div className="hero-icon">
              <Music className="main-icon" />
            </div>
            <h1 className="hero-title">
              About <span className="gradient-text">MelodyFlow</span>
            </h1>
            <p className="hero-subtitle">
              Your gateway to an immersive music experience. Discover, organize, and enjoy your favorite tracks
              with our beautifully crafted music player designed for true music lovers.
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="mission-section">
          <h2 className="section-title">Our Mission</h2>
          <div className="mission-content">
            <div className="mission-text">
              <p className="mission-description">
                At MelodyFlow, we believe music is more than just sound – it's emotion, memory, and connection. 
                Our mission is to create the ultimate digital music experience that brings you closer to the 
                music you love while helping you discover new favorites.
              </p>
              <p className="mission-description">
                We're passionate about delivering a seamless, beautiful, and intuitive platform that puts 
                your music first. Every feature is thoughtfully designed to enhance your listening journey.
              </p>
            </div>
            <div className="mission-visual">
              <div className="visual-element">
                <Heart className="heart-icon" />
                <span className="visual-text">Made with Love</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="features-section">
          <h2 className="section-title">Why Choose MelodyFlow?</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon-container">
                  {feature.icon}
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats-section">
          <h2 className="section-title">By the Numbers</h2>
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Developer Section */}
        <section className="developer-section">
          <h2 className="section-title">Meet the Developer</h2>
          <div className="developer-card">
            <div className="developer-avatar">
              <Code className="code-icon" />
            </div>
            <div className="developer-info">
              <h3 className="developer-name">Built with Passion</h3>
              <p className="developer-description">
                MelodyFlow is crafted as a showcase of modern web development using React, 
                featuring responsive design, smooth animations, and intuitive user experience. 
                This project demonstrates proficiency in frontend development and UI/UX design.
              </p>
              <div className="developer-links">
                <a href="https://github.com" className="dev-link" target="_blank" rel="noopener noreferrer">
                  <Github className="link-icon" />
                  <span>GitHub</span>
                </a>
                <a href="https://linkedin.com" className="dev-link" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="link-icon" />
                  <span>LinkedIn</span>
                </a>
                <a href="mailto:hello@melodyflow.com" className="dev-link">
                  <Mail className="link-icon" />
                  <span>Contact</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="tech-section">
          <h2 className="section-title">Built With</h2>
          <div className="tech-stack">
            <div className="tech-item">React</div>
            <div className="tech-item">React Router</div>
            <div className="tech-item">Context API</div>
            <div className="tech-item">CSS3</div>
            <div className="tech-item">Lucide Icons</div>
            <div className="tech-item">Responsive Design</div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Start Your Music Journey?</h2>
            <p className="cta-description">
              Dive into your music library and discover the joy of organized, beautiful music playback.
            </p>
            <div className="cta-buttons">
              <button className="cta-button primary">
                <Music className="cta-icon" />
                Explore Library
              </button>
              <button className="cta-button secondary">
                <Heart className="cta-icon" />
                Create Playlist
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;