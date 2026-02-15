import React from 'react';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-grid">
          <div className="about-text">
            <p className="about-intro">
              I'm an Angular Developer with 4 years of hands-on experience building responsive, 
              enterprise-grade web applications. My expertise lies in crafting modern UI components 
              with HTML5, CSS3, TypeScript, and Angular (versions 12, 13, and 17).
            </p>
            <p className="about-details">
              While I've built my professional foundation in Angular frontend development, my passion 
              for learning drives me to expand into the full stack realm. Currently, I'm actively 
              exploring <b>React, Express, and Supabase </b> to broaden my capabilities. I'm enthusiastic 
              about transitioning into full-stack roles where I can leverage both my solid frontend 
              expertise and growing backend skills to build complete, scalable web solutions.
            </p>
            <div className="about-stats">
              {/* <div className="stat-item">
                <div className="stat-number">5+</div>
                <div className="stat-label">Applications Built</div>
              </div> */}
              <div className="stat-item">
                <div className="stat-number">4</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">2</div>
                <div className="stat-label">Awards Received</div>
              </div>
            </div>
          </div>
          <div className="about-image">
            <div className="image-placeholder">
              {/* <div className="placeholder-icon">👨‍💻
                
              </div> */}
              <div>
                <img src="./src/assets/charitha_photo.jpg" alt="could not load" width={395} height={390} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
