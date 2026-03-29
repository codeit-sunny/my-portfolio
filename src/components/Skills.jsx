// Skills.jsx
import React, { useState } from "react";
import "./Skills.css";

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const skills = {
    frontend: [
      { name: "React", level: 90 },
      { name: "Tailwind", level: 88 },
      { name: "HTML/CSS", level: 92 },
      { name: "JavaScript", level: 88 },
      { name: "TypeScript", level: 82 }
    ],
    backend: [
      { name: "C", level: 80 },
      { name: "Django", level: 80 },
      { name: "Python", level: 85 },
      { name: "SQL", level: 78 },
      { name: "MongoDB", level: 84 }
    ],
    tools: [
      { name: "Git", level: 88 },
      { name: "GitHub", level: 90 },
      { name: "Docker", level: 75 },
      { name: "Firebase", level: 82 },
      { name: "VS Code", level: 95 },
    ]
  };

  const allSkills = [
    ...skills.frontend,
    ...skills.backend,
    ...skills.tools
  ];

  const getDisplaySkills = () => {
    switch(activeCategory) {
      case "frontend":
        return skills.frontend;
      case "backend":
        return skills.backend;
      case "tools":
        return skills.tools;
      default:
        return allSkills;
    }
  };

  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        {/* Header */}
        <div className="skills-header">
          <h2 className="skills-title">My Skills</h2>
          <p className="skills-subtitle">
            Technologies I've mastered and my proficiency levels
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div className="skills-filter">
          <button 
            className={`filter-btn ${activeCategory === "all" ? "active" : ""}`}
            onClick={() => setActiveCategory("all")}
          >
            All Skills
          </button>
          <button 
            className={`filter-btn ${activeCategory === "frontend" ? "active" : ""}`}
            onClick={() => setActiveCategory("frontend")}
          >
            Frontend
          </button>
          <button 
            className={`filter-btn ${activeCategory === "backend" ? "active" : ""}`}
            onClick={() => setActiveCategory("backend")}
          >
            Backend
          </button>
          <button 
            className={`filter-btn ${activeCategory === "tools" ? "active" : ""}`}
            onClick={() => setActiveCategory("tools")}
          >
            Tools
          </button>
        </div>

        {/* Skills Grid with Animation */}
        <div className="skills-grid">
          {getDisplaySkills().map((skill, index) => (
            <div 
              key={skill.name} 
              className="skill-card-motion"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="skill-info">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-percentage">{skill.level}%</span>
              </div>
              <div className="skill-bar">
                <div 
                  className="skill-progress"
                  style={{ width: `${skill.level}%` }}
                >
                  <div className="skill-glow"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Floating Skills Animation */}
        <div className="floating-skills">
          {allSkills.map((skill, index) => (
            <div 
              key={skill.name} 
              className="floating-skill"
              style={{
                animationDelay: `${index * 0.2}s`,
                left: `${Math.random() * 100}%`,
                animationDuration: `${15 + Math.random() * 10}s`
              }}
            >
              {skill.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;