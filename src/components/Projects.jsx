import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: "AI-Powered Daily Time Tracking & Analytics Dashboard",
      description: "A responsive web application to log your daily activities (up to 1440 minutes per day) and visualize them using Firebase and Chart.js.",
      tech: ["HTML", "CSS", "JavaScript", "Firebase"],
      color: "#ec4899"
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card" style={{ '--accent-color': project.color }}>
              <div className="project-number">0{index + 1}</div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                {project.tech.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>
              <div className="project-links">
                <a href='https://ai-evaluation-one.vercel.app/index.html'  target="_blank">
                <button className="project-link">View Project →</button>
                </a>
                <a href='https://github.com/charitha-22/AI-evaluation' target="_blank">
                <button className="project-link">GitHub →</button>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
