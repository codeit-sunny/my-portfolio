// Hero.jsx
import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section" id="home">
      {/* Animated Background Elements */}
      <div className="gradient-overlay"></div>
      
      {/* Floating Circles */}
      <div className="floating-circle circle-1"></div>
      <div className="floating-circle circle-2"></div>
      <div className="floating-circle circle-3"></div>
      
      {/* Shooting Stars */}
      <div className="shooting-star star-1"></div>
      <div className="shooting-star star-2"></div>
      <div className="shooting-star star-3"></div>
      <div className="shooting-star star-4"></div>
      <div className="shooting-star star-5"></div>
      
      {/* Meteors */}
      <div className="meteor meteor-1"></div>
      <div className="meteor meteor-2"></div>
      <div className="meteor meteor-3"></div>
      <div className="meteor meteor-4"></div>
      <div className="meteor meteor-5"></div>
      
      {/* Stars Background */}
      <div className="stars-container">
        {[...Array(100)].map((_, i) => (
          <div key={i} className="star" style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            width: `${Math.random() * 3 + 1}px`,
            height: `${Math.random() * 3 + 1}px`
          }}></div>
        ))}
      </div>
      
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-text">Welcome to my portfolio</span>
            <span className="badge-glow"></span>
          </div>
          
          <h1 className="hero-title">
            <span className="title-line">Hi, I'm</span>
            <span className="title-name">Sunny Raj</span>
            <span className="title-role">Full Stack Developer</span>
          </h1>
          
          <p className="hero-description">
            I craft beautiful, responsive, and high-performance web applications
            that deliver exceptional user experiences. Let's bring your ideas to life!
          </p>
          
          <div className="hero-buttons">
            <a href="#projects" className="btn-primary">
              View My Work
              <span className="btn-icon">→</span>
            </a>
            <a href="#contact" className="btn-secondary">
              Contact Me
            </a>
          </div>
          
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">5+</span>
              <span className="stat-label">Projects Completed</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">6+</span>
              <span className="stat-label">Months Experience</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">10+</span>
              <span className="stat-label">Happy Clients</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;