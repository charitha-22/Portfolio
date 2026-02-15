import React from 'react';
import { Canvas } from '@react-three/fiber';
import Scene3D from './Scene3D';

const Home = () => {
  return (
    <section id="home" className="hero-section">
      <div className="canvas-container">
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
          <Scene3D />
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
            <button className="btn btn-primary" onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}>
              View My Work
            </button>
            <button className="btn btn-secondary" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
              Get In Touch
            </button>
          </div>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <div className="mouse"></div>
        <span>Scroll to explore</span>
      </div>
    </section>
  );
};

export default Home;
