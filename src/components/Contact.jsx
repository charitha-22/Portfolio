import React from 'react';

const Contact = () => {
  return (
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
          {/* <form className="contact-form">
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
          </form> */}
        </div>
      </div>
    </section>
  );
};

export default Contact;
