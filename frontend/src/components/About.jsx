import React from 'react';
import './About.css';
import { BookOpen, Heart, Target } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="about section">
      <div className="about-container">
        <h2 className="section-title">CV / À Propos</h2>
        <div className="about-content">
          <div className="about-text">
            <p className="about-intro">
              Bonjour ! Je suis une développeuse et marketeuse digitale en formation,
              passionnée par la création d'expériences numériques qui ont du sens.
            </p>
            <p className="about-description">
              Mon approche combine la technique du développement web avec la stratégie
              du marketing digital pour créer des solutions qui ne sont pas seulement
              belles, mais aussi efficaces et accessibles à tous.
            </p>
            <p className="about-description">
              Je crois en l'émancipation par la technologie et en l'importance de
              rendre le digital accessible. Mon objectif est de créer des projets
              qui ont un impact réel et positif sur les utilisateurs.
            </p>
          </div>
          <div className="about-values">
            <div className="value-card">
              <div className="value-icon">
                <BookOpen size={32} />
              </div>
              <h3>Apprentissage</h3>
              <p>En formation continue, toujours curieuse d'apprendre de nouvelles technologies et méthodes.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <Heart size={32} />
              </div>
              <h3>Accessibilité</h3>
              <p>Créer des solutions numériques inclusives et accessibles à tous, sans exception.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <Target size={32} />
              </div>
              <h3>Résultats</h3>
              <p>Orientée vers l'impact concret et mesurable de chaque projet réalisé.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;