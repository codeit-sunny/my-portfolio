// About.jsx
import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        {/* Header Section */}
        <div className="about-header">
          <h1 className="about-title">Get to Know Me</h1>
          <p className="about-subtitle">
            The mind behind the code & creativity
          </p>
        </div>

        {/* Personal Profile Section */}
        <div className="profile-section">
          <div className="profile-header">
            <h2 className="section-title">Personal Profile</h2>
            <span className="profile-badge">Full Stack Developer</span>
          </div>

          <p className="profile-description">
            I specialize in building modern web applications with a focus on
            performance, accessibility, and user experience. My approach
            combines technical expertise with creative problem-solving to
            deliver impactful digital solutions.
          </p>

          <div className="skills-grid">
            <div className="skill-card">
              <h3 className="skill-title">Frontend</h3>
              <p className="skill-text">React, Javascript, HTML/CSS</p>
            </div>
            <div className="skill-card">
              <h3 className="skill-title">Backend</h3>
              <p className="skill-text">Djnago, Python, SQL</p>
            </div>
          </div>

          <div className="cta-buttons">
            <a href="#contact" className="btn btn-primary">
              Contact Me
            </a>
            <a
              href="https://docs.google.com/document/d/1DrTR3NJJmzr4BbZ-3OLi9T5Es3EMbZaw/edit?usp=drive_link&ouid=107649180305318585950&rtpof=true&sd=true"
              className="btn btn-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="divider"></div>

        {/* Development Philosophy Section */}
        <div className="philosophy-section">
          <h2 className="section-title">Development Philosophy</h2>
          <p className="section-description">
            I believe in writing clean, maintainable code with thorough
            documentation. My development process emphasizes testing,
            performance optimization, and progressive enhancement.
          </p>
        </div>

        {/* Divider */}
        <div className="divider"></div>

        {/* Professional Approach Section */}
        <div className="approach-section">
          <h2 className="section-title">Professional Approach</h2>
          <p className="section-description">
            With experience in both startups and enterprise environments, I
            adapt my workflow to project needs. I value clear communication,
            agile methodologies, and continuous learning.
          </p>
        </div>

        {/* Stats Section */}
        <div className="stats-section">
          <div className="stat-card">
            <div className="stat-number">5+</div>
            <div className="stat-label">Projects Completed</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">100%</div>
            <div className="stat-label">Client Satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
