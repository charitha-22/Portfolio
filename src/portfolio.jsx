import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Text3D, Center, Environment, MeshDistortMaterial, Sphere } from '@react-three/drei';
import * as THREE from 'three';

// Animated 3D Background Sphere
function AnimatedSphere() {
  const meshRef = useRef();
  
  useFrame((state) => {
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <Sphere ref={meshRef} args={[1.5, 64, 64]} position={[3, 0, -2]}>
        <MeshDistortMaterial
          color="#6366f1"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  );
}

// Floating 3D Text
function FloatingText({ text, position }) {
  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <Center position={position}>
        <Text3D
          font="/fonts/helvetiker_regular.typeface.json"
          size={0.3}
          height={0.1}
          curveSegments={12}
        >
          {text}
          <meshStandardMaterial color="#ec4899" metalness={0.8} roughness={0.2} />
        </Text3D>
      </Center>
    </Float>
  );
}

// Particle System
function Particles({ count = 100 }) {
  const points = useRef();
  
  const particlesPosition = React.useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return positions;
  }, [count]);

  useFrame((state) => {
    points.current.rotation.y = state.clock.elapsedTime * 0.05;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particlesPosition.length / 3}
          array={particlesPosition}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#8b5cf6" sizeAttenuation transparent opacity={0.6} />
    </points>
  );
}

// 3D Scene Component
function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#6366f1" />
      
      <Suspense fallback={null}>
        <AnimatedSphere />
        <Particles count={150} />
        <Environment preset="night" />
      </Suspense>
      
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 3}
      />
    </>
  );
}

// Main Portfolio Component
export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      setScrollProgress((currentScroll / totalScroll) * 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      title: "Component Library System",
      description: "Developed a shared component library with reusable Angular components, reducing feature release times by 40% across 5+ applications.",
      tech: ["Angular 17", "TypeScript", "RxJS", "Angular Material"],
      color: "#ec4899"
    },
    {
      title: "Personal Project 1",
      description: "Coming soon - Building a full-stack application to showcase my React and Express skills.",
      tech: ["React", "Express", "Supabase", "TypeScript"],
      color: "#8b5cf6"
    },
    {
      title: "Personal Project 2",
      description: "Coming soon - Planning to build an innovative web application.",
      tech: ["React", "Node.js", "MongoDB"],
      color: "#6366f1"
    },
    {
      title: "Personal Project 3",
      description: "Coming soon - Exciting full-stack project in development.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS"],
      color: "#14b8a6"
    }
  ];

  const skills = [
    { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
    { name: "Angular", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg" },
    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "Angular Material", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg" },
    { name: "RxJS", icon: "https://rxjs.dev/generated/images/marketing/home/Rx_Logo-512-512.png" },
    { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
    { name: "Supabase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg" },
    { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
    { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
    { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
    { name: "Postman", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg" },
    { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
    { name: "Chrome DevTools", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/chrome/chrome-original.svg" }
  ];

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
    <div className="portfolio-container">
      {/* Progress Bar */}
      <div className="progress-bar" style={{ width: `${scrollProgress}%` }} />

      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-logo">Charitha</div>
        <div className="nav-links">
          <a href="#home" onClick={() => setActiveSection('home')}>Home</a>
          <a href="#about" onClick={() => setActiveSection('about')}>About</a>
          <a href="#projects" onClick={() => setActiveSection('projects')}>Projects</a>
          <a href="#experience" onClick={() => setActiveSection('experience')}>Experience</a>
          <a href="#skills" onClick={() => setActiveSection('skills')}>Skills</a>
          <a href="#contact" onClick={() => setActiveSection('contact')}>Contact</a>
        </div>
      </nav>

      {/* Hero Section with 3D Background */}
      <section id="home" className="hero-section">
        <div className="canvas-container">
          <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
            <Scene />
          </Canvas>
        </div>
        
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Hi, I'm <span className="gradient-text">Charitha M</span>
            </h1>
            <p className="hero-subtitle">Full Stack Web Developer</p>
            <p className="hero-description">
              Transforming ideas into scalable web solutions with modern frameworks and clean code
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary">View My Work</button>
              <button className="btn btn-secondary">Get In Touch</button>
            </div>
          </div>
        </div>
        
        <div className="scroll-indicator">
          <div className="mouse"></div>
          <span>Scroll to explore</span>
        </div>
      </section>

      {/* About Section */}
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
                exploring React, Express, and Supabase to broaden my capabilities. I'm enthusiastic 
                about transitioning into full-stack roles where I can leverage both my solid frontend 
                expertise and growing backend skills to build complete, scalable web solutions.
              </p>
              <div className="about-stats">
                <div className="stat-item">
                  <div className="stat-number">5+</div>
                  <div className="stat-label">Applications Built</div>
                </div>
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
                <div className="placeholder-icon">👨‍💻</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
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
                  <button className="project-link">View Project →</button>
                  <button className="project-link">GitHub →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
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

      {/* Skills Section */}
      <section id="skills" className="skills-section">
        <div className="container">
          <h2 className="section-title">Technical Skills</h2>
          <p className="skills-subtitle">Skills I have mastered yet</p>
          <div className="skills-icon-grid">
            {skills.map((skill, index) => (
              <div key={index} className="skill-icon-item">
                <div className="skill-icon-wrapper">
                  <img src={skill.icon} alt={skill.name} className="skill-icon" />
                </div>
                <span className="skill-icon-name">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="container">
          <h2 className="section-title">Let's Connect</h2>
          <div className="contact-content">
            <div className="contact-info">
              <h3>Get In Touch</h3>
              <p>
                I'm open to discussing new opportunities, especially full-stack roles where 
                I can leverage my Angular expertise and growing React/Express skills.
              </p>
              <div className="contact-methods">
                <a href="mailto:modiyamcharitha22@gmail.com" className="contact-method">
                  <span className="method-icon">📧</span>
                  <span>modiyamcharitha22@gmail.com</span>
                </a>
                <a href="tel:+918088499510" className="contact-method">
                  <span className="method-icon">📱</span>
                  <span>+91 8088499510</span>
                </a>
                <a href="#" className="contact-method">
                  <span className="method-icon">📍</span>
                  <span>Bangalore, India</span>
                </a>
              </div>
              <div className="social-links">
                <a href="https://github.com/charitha-22" target="_blank" rel="noopener noreferrer" className="social-link">GitHub</a>
                <a href="https://www.linkedin.com/in/charitha-m-990ab0165" target="_blank" rel="noopener noreferrer" className="social-link">LinkedIn</a>
              </div>
            </div>
            <form className="contact-form">
              <div className="form-group">
                <input type="text" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Your Email" required />
              </div>
              <div className="form-group">
                <textarea placeholder="Your Message" rows="5" required></textarea>
              </div>
              <button type="submit" className="btn btn-primary">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>© 2026 Charitha M. Crafted with React & Three.js</p>
        </div>
      </footer>

      <style jsx>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        :root {
          --bg-primary: #0a0a0f;
          --bg-secondary: #111118;
          --bg-tertiary: #1a1a24;
          --text-primary: #ffffff;
          --text-secondary: #b4b4b8;
          --accent-purple: #8b5cf6;
          --accent-pink: #ec4899;
          --accent-blue: #6366f1;
          --accent-teal: #14b8a6;
        }

        body {
          font-family: 'Outfit', 'Geologica', -apple-system, BlinkMacSystemFont, sans-serif;
          background: var(--bg-primary);
          color: var(--text-primary);
          overflow-x: hidden;
          line-height: 1.6;
        }

        .portfolio-container {
          width: 100%;
          min-height: 100vh;
        }

        /* Progress Bar */
        .progress-bar {
          position: fixed;
          top: 0;
          left: 0;
          height: 3px;
          background: linear-gradient(90deg, var(--accent-pink), var(--accent-purple), var(--accent-blue));
          z-index: 1000;
          transition: width 0.1s ease;
        }

        /* Navigation */
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          padding: 1.5rem 4rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: rgba(10, 10, 15, 0.8);
          backdrop-filter: blur(20px);
          z-index: 999;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .nav-logo {
          font-size: 1.5rem;
          font-weight: 700;
          background: linear-gradient(135deg, var(--accent-pink), var(--accent-purple));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          letter-spacing: -0.02em;
        }

        .nav-links {
          display: flex;
          gap: 2.5rem;
        }

        .nav-links a {
          color: var(--text-secondary);
          text-decoration: none;
          font-weight: 500;
          transition: all 0.3s ease;
          position: relative;
          font-size: 0.95rem;
          letter-spacing: 0.02em;
        }

        .nav-links a::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, var(--accent-pink), var(--accent-purple));
          transition: width 0.3s ease;
        }

        .nav-links a:hover {
          color: var(--text-primary);
        }

        .nav-links a:hover::after {
          width: 100%;
        }

        /* Hero Section */
        .hero-section {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .canvas-container {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 0;
        }

        .hero-content {
          position: relative;
          z-index: 1;
          text-align: center;
          padding: 2rem;
          max-width: 900px;
        }

        .hero-title {
          font-size: 5rem;
          font-weight: 800;
          margin-bottom: 1rem;
          line-height: 1.1;
          letter-spacing: -0.03em;
          animation: fadeInUp 1s ease-out;
        }

        .gradient-text {
          background: linear-gradient(135deg, var(--accent-pink), var(--accent-purple), var(--accent-blue));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: gradientShift 3s ease infinite;
          background-size: 200% 200%;
        }

        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .hero-subtitle {
          font-size: 1.8rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
          font-weight: 500;
          animation: fadeInUp 1s ease-out 0.2s backwards;
        }

        .hero-description {
          font-size: 1.1rem;
          color: var(--text-secondary);
          margin-bottom: 2.5rem;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
          animation: fadeInUp 1s ease-out 0.4s backwards;
        }

        .hero-buttons {
          display: flex;
          gap: 1.5rem;
          justify-content: center;
          animation: fadeInUp 1s ease-out 0.6s backwards;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .btn {
          padding: 1rem 2.5rem;
          font-size: 1rem;
          font-weight: 600;
          border: none;
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .btn-primary {
          background: linear-gradient(135deg, var(--accent-pink), var(--accent-purple));
          color: white;
          box-shadow: 0 10px 30px rgba(236, 72, 153, 0.3);
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 15px 40px rgba(236, 72, 153, 0.4);
        }

        .btn-secondary {
          background: transparent;
          color: var(--text-primary);
          border: 2px solid var(--accent-purple);
        }

        .btn-secondary:hover {
          background: var(--accent-purple);
          transform: translateY(-2px);
        }

        .scroll-indicator {
          position: absolute;
          bottom: 3rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          color: var(--text-secondary);
          font-size: 0.85rem;
          animation: bounce 2s infinite;
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateX(-50%) translateY(0);
          }
          40% {
            transform: translateX(-50%) translateY(-10px);
          }
          60% {
            transform: translateX(-50%) translateY(-5px);
          }
        }

        .mouse {
          width: 25px;
          height: 40px;
          border: 2px solid var(--accent-purple);
          border-radius: 20px;
          position: relative;
        }

        .mouse::before {
          content: '';
          position: absolute;
          top: 8px;
          left: 50%;
          transform: translateX(-50%);
          width: 3px;
          height: 8px;
          background: var(--accent-purple);
          border-radius: 2px;
          animation: scroll 2s infinite;
        }

        @keyframes scroll {
          0% {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
          }
          100% {
            opacity: 0;
            transform: translateX(-50%) translateY(15px);
          }
        }

        /* Common Section Styles */
        section {
          padding: 6rem 2rem;
          position: relative;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .section-title {
          font-size: 3rem;
          font-weight: 800;
          margin-bottom: 4rem;
          text-align: center;
          letter-spacing: -0.02em;
          position: relative;
          display: inline-block;
          left: 50%;
          transform: translateX(-50%);
        }

        .section-title::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 0;
          width: 60%;
          height: 4px;
          background: linear-gradient(90deg, var(--accent-pink), var(--accent-purple));
          border-radius: 2px;
        }

        /* About Section */
        .about-section {
          background: var(--bg-secondary);
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .about-intro {
          font-size: 1.3rem;
          line-height: 1.8;
          margin-bottom: 1.5rem;
          color: var(--text-primary);
        }

        .about-details {
          font-size: 1.1rem;
          line-height: 1.8;
          color: var(--text-secondary);
          margin-bottom: 2.5rem;
        }

        .about-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          margin-top: 3rem;
        }

        .stat-item {
          text-align: center;
          padding: 1.5rem;
          background: var(--bg-tertiary);
          border-radius: 15px;
          border: 1px solid rgba(139, 92, 246, 0.2);
          transition: all 0.3s ease;
        }

        .stat-item:hover {
          transform: translateY(-5px);
          border-color: var(--accent-purple);
          box-shadow: 0 10px 30px rgba(139, 92, 246, 0.2);
        }

        .stat-number {
          font-size: 2.5rem;
          font-weight: 800;
          background: linear-gradient(135deg, var(--accent-pink), var(--accent-purple));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          font-size: 0.9rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .about-image {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .image-placeholder {
          width: 350px;
          height: 350px;
          background: linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(236, 72, 153, 0.2));
          border-radius: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid rgba(139, 92, 246, 0.3);
          position: relative;
          overflow: hidden;
        }

        .image-placeholder::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.05), transparent);
          animation: shimmer 3s infinite;
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%) translateY(-100%) rotate(45deg);
          }
          100% {
            transform: translateX(100%) translateY(100%) rotate(45deg);
          }
        }

        .placeholder-icon {
          font-size: 8rem;
          opacity: 0.3;
        }

        /* Projects Section */
        .projects-section {
          background: var(--bg-primary);
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2.5rem;
        }

        .project-card {
          background: var(--bg-secondary);
          padding: 2.5rem;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.05);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .project-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: var(--accent-color);
          transform: scaleX(0);
          transition: transform 0.3s ease;
        }

        .project-card:hover {
          transform: translateY(-10px);
          border-color: var(--accent-color);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }

        .project-card:hover::before {
          transform: scaleX(1);
        }

        .project-number {
          font-size: 3rem;
          font-weight: 800;
          color: rgba(255, 255, 255, 0.05);
          position: absolute;
          top: 1rem;
          right: 1.5rem;
        }

        .project-title {
          font-size: 1.6rem;
          font-weight: 700;
          margin-bottom: 1rem;
          color: var(--text-primary);
        }

        .project-description {
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: 1.5rem;
        }

        .project-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 0.8rem;
          margin-bottom: 1.5rem;
        }

        .tech-tag {
          padding: 0.4rem 1rem;
          background: rgba(139, 92, 246, 0.1);
          color: var(--accent-purple);
          border-radius: 20px;
          font-size: 0.85rem;
          border: 1px solid rgba(139, 92, 246, 0.3);
        }

        .project-links {
          display: flex;
          gap: 1rem;
        }

        .project-link {
          background: transparent;
          border: none;
          color: var(--accent-color);
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 0.95rem;
        }

        .project-link:hover {
          color: var(--text-primary);
          transform: translateX(5px);
        }

        /* Experience Section */
        .experience-section {
          background: var(--bg-primary);
        }

        .experience-timeline {
          max-width: 900px;
          margin: 0 auto;
          position: relative;
        }

        .experience-timeline::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 2px;
          background: linear-gradient(180deg, var(--accent-pink), var(--accent-purple), var(--accent-blue));
        }

        .experience-card {
          position: relative;
          padding: 2rem 2rem 2rem 3rem;
          margin-bottom: 2rem;
          background: var(--bg-secondary);
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.05);
          transition: all 0.3s ease;
        }

        .experience-card::before {
          content: '';
          position: absolute;
          left: -6px;
          top: 2.5rem;
          width: 14px;
          height: 14px;
          background: var(--accent-purple);
          border-radius: 50%;
          border: 3px solid var(--bg-primary);
          box-shadow: 0 0 20px rgba(139, 92, 246, 0.5);
        }

        .experience-card:hover {
          transform: translateX(10px);
          border-color: var(--accent-purple);
          box-shadow: 0 10px 40px rgba(139, 92, 246, 0.2);
        }

        .experience-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1rem;
          gap: 2rem;
        }

        .experience-position {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          background: linear-gradient(135deg, var(--accent-pink), var(--accent-purple));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .experience-company {
          font-size: 1.2rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .experience-meta {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.3rem;
          min-width: 150px;
        }

        .experience-period {
          color: var(--accent-purple);
          font-weight: 600;
          font-size: 0.95rem;
        }

        .experience-location {
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        .experience-description {
          color: var(--text-secondary);
          line-height: 1.8;
          margin-bottom: 1rem;
        }

        .experience-achievements {
          list-style: none;
          padding: 0;
        }

        .experience-achievements li {
          position: relative;
          padding-left: 1.5rem;
          margin-bottom: 0.5rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .experience-achievements li::before {
          content: '▹';
          position: absolute;
          left: 0;
          color: var(--accent-purple);
          font-weight: bold;
        }

        /* Skills Section - Icon Grid */
        .skills-section {
          background: var(--bg-secondary);
          position: relative;
        }

        .skills-subtitle {
          text-align: center;
          color: var(--text-secondary);
          font-size: 1.1rem;
          margin-top: -2.5rem;
          margin-bottom: 3rem;
        }

        .skills-icon-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          gap: 2.5rem;
          max-width: 1000px;
          margin: 0 auto;
          padding: 2rem;
        }

        .skill-icon-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          transition: all 0.3s ease;
        }

        .skill-icon-item:hover {
          transform: translateY(-10px);
        }

        .skill-icon-wrapper {
          width: 80px;
          height: 80px;
          background: var(--bg-tertiary);
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
          border: 1px solid rgba(255, 255, 255, 0.05);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .skill-icon-wrapper::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(236, 72, 153, 0.1));
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .skill-icon-item:hover .skill-icon-wrapper {
          border-color: var(--accent-purple);
          box-shadow: 0 10px 30px rgba(139, 92, 246, 0.3);
        }

        .skill-icon-item:hover .skill-icon-wrapper::before {
          opacity: 1;
        }

        .skill-icon {
          width: 100%;
          height: 100%;
          object-fit: contain;
          position: relative;
          z-index: 1;
        }

        .skill-icon-name {
          color: var(--text-secondary);
          font-size: 0.9rem;
          font-weight: 500;
          text-align: center;
          transition: color 0.3s ease;
        }

        .skill-icon-item:hover .skill-icon-name {
          color: var(--text-primary);
        }

        /* Contact Section */
        .contact-section {
          background: var(--bg-primary);
        }

        .contact-content {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 4rem;
        }

        .contact-info h3 {
          font-size: 2rem;
          margin-bottom: 1rem;
          background: linear-gradient(135deg, var(--accent-pink), var(--accent-purple));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .contact-info p {
          color: var(--text-secondary);
          line-height: 1.8;
          margin-bottom: 2rem;
        }

        .contact-methods {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .contact-method {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          background: var(--bg-secondary);
          border-radius: 10px;
          text-decoration: none;
          color: var(--text-primary);
          transition: all 0.3s ease;
          border: 1px solid transparent;
        }

        .contact-method:hover {
          border-color: var(--accent-purple);
          transform: translateX(5px);
        }

        .method-icon {
          font-size: 1.5rem;
        }

        .social-links {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .social-link {
          padding: 0.8rem 1.5rem;
          background: var(--bg-secondary);
          color: var(--text-primary);
          text-decoration: none;
          border-radius: 25px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: all 0.3s ease;
        }

        .social-link:hover {
          background: var(--accent-purple);
          border-color: var(--accent-purple);
          transform: translateY(-3px);
        }

        .contact-form {
          background: var(--bg-secondary);
          padding: 2.5rem;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 1rem;
          background: var(--bg-tertiary);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          color: var(--text-primary);
          font-size: 1rem;
          font-family: inherit;
          transition: all 0.3s ease;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--accent-purple);
          box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1);
        }

        .form-group textarea {
          resize: vertical;
        }

        /* Footer */
        .footer {
          background: var(--bg-secondary);
          padding: 2rem;
          text-align: center;
          color: var(--text-secondary);
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }

        /* Responsive */
        @media (max-width: 768px) {
          .navbar {
            padding: 1rem 2rem;
          }

          .nav-links {
            gap: 1.5rem;
            font-size: 0.85rem;
          }

          .hero-title {
            font-size: 3rem;
          }

          .hero-subtitle {
            font-size: 1.3rem;
          }

          .hero-buttons {
            flex-direction: column;
          }

          .about-grid,
          .contact-content {
            grid-template-columns: 1fr;
          }

          .about-stats {
            grid-template-columns: 1fr;
          }

          .skills-grid {
            grid-template-columns: 1fr;
          }

          .skills-icon-grid {
            grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
            gap: 1.5rem;
          }

          .skill-icon-wrapper {
            width: 70px;
            height: 70px;
          }

          .experience-header {
            flex-direction: column;
          }

          .experience-meta {
            align-items: flex-start;
            min-width: auto;
          }

          .experience-timeline::before {
            display: none;
          }

          .experience-card::before {
            display: none;
          }

          .experience-card {
            padding: 1.5rem;
          }

          .projects-grid {
            grid-template-columns: 1fr;
          }

          .section-title {
            font-size: 2rem;
          }
        }
      `}</style>
    </div>
  );
}
