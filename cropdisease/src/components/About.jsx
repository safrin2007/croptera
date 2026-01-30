import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-container">
      <div className="about-header">
        <h1>About Croptera</h1>
        <p className="tagline">Your Smart Farming Companion</p>
      </div>

      <div className="about-content">
        <section className="mission-section">
          <h2>Our Mission</h2>
          <p>
            Croptera is designed to empower farmers with cutting-edge technology 
            for early crop disease detection. By simply taking a photo of your crop, 
            our AI-powered system identifies diseases and provides actionable solutions 
            to protect your harvest.
          </p>
        </section>

        <section className="features-section">
          <h2>Key Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📸</div>
              <h3>Easy Image Capture</h3>
              <p>Take photos directly from your phone's camera</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3>AI Disease Detection</h3>
              <p>Advanced algorithms identify crop diseases instantly</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💡</div>
              <h3>Smart Solutions</h3>
              <p>Get treatment recommendations and preventive measures</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🌤️</div>
              <h3>Weather Integration</h3>
              <p>Track weather conditions affecting your crops</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Crop Management</h3>
              <p>Monitor multiple crops across seasons</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🌾</div>
              <h3>Multi-Crop Support</h3>
              <p>Rice, Wheat, Corn, Tomato, Potato, Cotton & more</p>
            </div>
          </div>
        </section>

        <section className="how-it-works">
          <h2>How It Works</h2>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Select Your Crop</h3>
              <p>Choose from our supported crop varieties</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Capture Image</h3>
              <p>Take a clear photo of the affected plant</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Get Diagnosis</h3>
              <p>Receive instant disease identification</p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <h3>Apply Solution</h3>
              <p>Follow recommended treatments</p>
            </div>
          </div>
        </section>

        <section className="team-section">
          <h2>Our Team</h2>
          <p>
            Croptera is built by a dedicated team of developers and agricultural 
            enthusiasts committed to making farming smarter and more sustainable.
          </p>
        </section>

        <section className="contact-section">
          <h2>Get in Touch</h2>
          <p>Have questions or feedback? We'd love to hear from you!</p>
          <div className="contact-info">
            <p>📧 Email: support@croptera.com</p>
            <p>📱 Support: Available 24/7</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
