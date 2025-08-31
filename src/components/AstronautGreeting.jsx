import React from 'react';
import './AstronautGreeting.css';
import SimpleAstronaut3D from './SimpleAstronaut3D';

const AstronautGreeting = ({ onComplete }) => {
  return (
    <div className="astronaut-greeting">
      <div className="stars-bg">
        {[...Array(100)].map((_, i) => (
          <div
            key={i}
            className="star-particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`
            }}
          />
        ))}
      </div>
      
      <SimpleAstronaut3D />
      
      <div className="greeting-text">
        <h1 className="orv-title">「 Welcome, Reader 」</h1>
        <p className="astronaut-dialogue">
          "I am Yoo Joonghyuk... No, wait. I am your guide through this cosmic journey."
        </p>
        <p className="narrative-text">
          The stars whisper stories of skills, experiences, and worlds yet to be discovered...
        </p>
        <button className="begin-journey-btn" onClick={onComplete}>
          → Begin the Journey
        </button>
      </div>
    </div>
  );
};

export default AstronautGreeting;
