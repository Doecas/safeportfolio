import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero section">
      <div className="hero-content">
        <div className="hero-image-container">
          <img 
            src="https://customer-assets.emergentagent.com/job_creativecodefolio/artifacts/1a7qme4x_03c0b950-3195-4c76-9b4d-8d4a2e298c9a_IMG_1246.jpeg" 
            alt="Profile" 
            className="hero-image"
          />
        </div>
        <h1 className="hero-title">Développeuse & Marketeuse Digitale</h1>
        <p className="hero-subtitle">
          Passionnée par le développement web et le marketing digital,
          <br />
          je crée des expériences numériques accessibles et impactantes.
        </p>
        <div className="hero-cta">
          <button className="cta-button primary" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
            Me Contacter
          </button>
          <button className="cta-button secondary" onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}>
            En Savoir Plus
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;