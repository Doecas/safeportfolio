import React from 'react';
import './Skills.css';
import { Code, Cloud, TrendingUp } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      icon: <Code size={36} />,
      title: 'Développement Web',
      skills: [
        { name: 'HTML', level: 85 },
        { name: 'CSS', level: 80 },
        { name: 'JavaScript', level: 75 }
      ]
    },
    {
      icon: <Cloud size={36} />,
      title: 'Outils Microsoft',
      skills: [
        { name: 'Microsoft 365', level: 90 },
        { name: 'PowerApps', level: 75 },
        { name: 'Suite Office', level: 95 }
      ]
    },
    {
      icon: <TrendingUp size={36} />,
      title: 'Marketing Digital',
      skills: [
        { name: 'Stratégie de Contenu', level: 80 },
        { name: 'Communication Digitale', level: 85 },
        { name: 'Google Analytics', level: 70 },
        { name: 'Automatisation', level: 75 }
      ]
    }
  ];

  return (
    <section id="skills" className="skills section">
      <div className="skills-container">
        <h2 className="section-title">Compétences</h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <div className="category-header">
                <div className="category-icon">{category.icon}</div>
                <h3 className="category-title">{category.title}</h3>
              </div>
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-progress" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;