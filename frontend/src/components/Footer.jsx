import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="footer-text">
          © {currentYear} Portfolio. Conçu avec passion et dévouement.
        </p>
        <p className="footer-subtext">
          Développé avec React - Déploiement prêt en un mois
        </p>
      </div>
    </footer>
  );
};

export default Footer;