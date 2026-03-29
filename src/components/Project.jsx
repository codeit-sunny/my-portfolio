// Projects.jsx
import React, { useState, useEffect, useRef } from "react";
import "./Project.css";
import crud from "../assets/crud.png"
import bank from "../assets/bank.png"
import rest from "../assets/api.png"

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const projects = [
    {
      id: 1,
      title: "CRUD Application",
      description: "A CRUD application enables the core functions of an e-commerce platform by allowing users and administrators to Create products and accounts, Read product listings and order details, Update inventory, pricing, and order statuses, and Delete discontinued items or outdated data, all while ensuring secure authentication and transactional integrity for sensitive operations like payments",
      technologies: ["Python", "Django", "SQLite", "Bootstrap", "HTML"],
      liveDemo: "https://github.com/codeit-sunny",
      sourceCode: "https://github.com/codeit-sunny",
      image: crud,
      gradient: "linear-gradient(135deg, #ff7a00, #ff9e2c)"
    },
    {
      id: 2,
      title: "Bank Simulation",
      description: "Real-time chat application with socket.io, user authentication, and group chats",
      technologies: ["python", "TKinter", "GUI"],
      liveDemo: "https://github.com/codeit-sunny",
      sourceCode: "https://github.com/codeit-sunny",
      image: bank,
      gradient: "linear-gradient(135deg, #ff7a00, #ff9e2c)"
    },
    {
     id: 3,
      title: "REST API",
      description: "Intelligent blog platform with AI-generated content suggestions and SEO optimization",
      technologies: ["Python", "Django", "SQLite"],
      liveDemo: "https://github.com/codeit-sunny",
      sourceCode: "https://github.com/codeit-sunny",
      image: rest,
      gradient: "linear-gradient(135deg, #ff7a00, #ff9e2c)"
    }
  ];

  return (
    <section className="projects-section" id="projects" ref={sectionRef}>
      <div className="projects-container">
        {/* Header */}
        <div className="projects-header">
          <h2 className="projects-title">Featured Projects</h2>
          <p className="projects-subtitle">
            Here are some of my recent projects, each carefully crafted with attention 
            to detail, performance, and user experience.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div 
              key={project.id} 
              className={`project-card ${isVisible ? 'animate' : ''}`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Card Glow Effect */}
              <div className="card-glow"></div>
              
              {/* Project Image */}
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="image-overlay">
                  <div className="tech-stack-badge">
                    {project.technologies.slice(0, 3).map(tech => (
                      <span key={tech} className="tech-tag">{tech}</span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="tech-tag">+{project.technologies.length - 3}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                
                {/* Technologies */}
                <div className="project-technologies">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-item">{tech}</span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="project-buttons">
                  <a 
                    href={project.liveDemo} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn-live"
                  >
                    Live Demo
                    <svg className="btn-icon" viewBox="0 0 24 24" fill="none">
                      <path d="M18 13V19C18 19.5304 17.7893 20.0391 17.4142 20.4142C17.0391 20.7893 16.5304 21 16 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V8C3 7.46957 3.21071 6.96086 3.58579 6.58579C3.96086 6.21071 4.46957 6 5 6H11M15 3H21M21 3V9M21 3L10 14" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"/>
                    </svg>
                  </a>
                  <a 
                    href={project.sourceCode} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn-source"
                  >
                    Source Code
                    <svg className="btn-icon" viewBox="0 0 24 24" fill="none">
                      <path d="M9 19C9 19 15 19 15 13M15 13L12 16M15 13L12 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* See All Projects Button */}
        <div className="see-all-container">
          <button className="see-all-btn">
            See All Projects →
            <span className="btn-glow"></span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;