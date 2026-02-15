import React from 'react';

const Navbar = ({ activeSection, setActiveSection }) => {
  return (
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
  );
};

export default Navbar;
