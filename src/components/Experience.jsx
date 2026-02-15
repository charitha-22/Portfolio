import React from 'react';

const Experience = () => {
  const experiences = [
    {
      company: "SLK Software",
      position: "Software Engineer",
      period: "Oct 2023 - Feb 2025",
      location: "Bangalore, India",
      description: "Delivered modern and maintainable UI components using HTML5/CSS3, TypeScript, and Angular 17. Leveraged advanced Angular features to create highly reusable components and reactive forms.",
      achievements: [
        "Reduced code duplication by 40% using Angular 17 standalone components and Signals",
        "Improved user form submission accuracy by 30% with complex reactive form validations",
        "Developed shared component library reused across 5+ applications, reducing feature release times by 40%",
        "Received 'Play to Win' award for handling complex tasks and meeting deadlines",
        "Awarded 'HIGH 5' for creating sophisticated reusable components praised by clients"
      ]
    },
    {
      company: "Sonata Software",
      position: "Software Engineer",
      period: "Mar 2021 - Oct 2023",
      location: "Bangalore, India",
      description: "Designed responsive UIs with Angular Material, HTML5, and CSS3. Integrated RESTful APIs and worked extensively on reactive forms, custom pipes, and reusable components.",
      achievements: [
        "Achieved 30% increase in mobile usability through responsive design implementation",
        "Reduced new feature development time by 25% by creating modular, reusable components",
        "Reduced production defects by 30% through efficient debugging with Chrome DevTools",
        "Managed source code efficiently using Git for version control and team collaboration",
        "Followed Agile methodologies contributing to iterative progress and timely delivery"
      ]
    }
  ];

  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="experience-card">
              <div className="experience-header">
                <div className="experience-main">
                  <h3 className="experience-position">{exp.position}</h3>
                  <h4 className="experience-company">{exp.company}</h4>
                </div>
                <div className="experience-meta">
                  <span className="experience-period">{exp.period}</span>
                  <span className="experience-location">📍 {exp.location}</span>
                </div>
              </div>
              <p className="experience-description">{exp.description}</p>
              <ul className="experience-achievements">
                {exp.achievements.map((achievement, i) => (
                  <li key={i}>{achievement}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
