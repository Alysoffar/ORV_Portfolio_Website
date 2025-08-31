import React, { useMemo } from 'react';
import './IntroSection.css';

const IntroSection = () => {
  const stars = useMemo(() => 
    [...Array(40)].map((_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      delay: Math.random() * 2
    })), []
  );

  return (
    <section className="intro-section">
      <div className="starry-bg">
        <div className="star-animation">
          {stars.map(star => (
            <span 
              key={star.id} 
              className="star" 
              style={{
                top: `${star.top}%`,
                left: `${star.left}%`,
                animationDelay: `${star.delay}s`
              }} 
            />
          ))}
        </div>
        <div className="content">
          <h1 className="glow-text">Welcome, Traveler</h1>
          <p className="bio-text">I am [Your Name], a cosmic explorer in the realms of AI, Web Development, and Cloud. My journey weaves through constellations of knowledge and worlds of experience. Let me guide you through my universe.</p>
          <div className="journey-animation" />
        </div>
      </div>
    </section>
  );
};

export default IntroSection;
