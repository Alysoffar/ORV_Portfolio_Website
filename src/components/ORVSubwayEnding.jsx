import React from 'react';
import './ORVSubwayEnding.css';
import SimpleSubway3D from './SimpleSubway3D';

const ORVSubwayEnding = ({ onRestart }) => {
  return (
    <div className="orv-subway-ending">
      <SimpleSubway3D />
      
      <div className="subway-car">
        <div className="subway-interior">
          <div className="subway-seats">
            <div className="seat-row">
              <div className="seat occupied">
                <div className="passenger">📚</div>
              </div>
              <div className="seat empty"></div>
              <div className="seat occupied">
                <div className="passenger">💼</div>
              </div>
            </div>
          </div>
          
          <div className="subway-windows">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="window">
                <div className="passing-light" style={{animationDelay: `${i * 0.3}s`}}></div>
              </div>
            ))}
          </div>

          <div className="ending-content">
            <div className="final-dialogue">
              <h1 className="orv-ending-title">「 The Journey Ends Here 」</h1>
              <div className="dialogue-box">
                <p className="narrator-text">
                  "The subway moves through endless tunnels of possibility..."
                </p>
                <p className="character-dialogue">
                  "Thank you for reading my story. Every skill, every project, every line of code—
                  they're all chapters in this ongoing narrative."
                </p>
                <p className="final-message">
                  "Will you be part of the next chapter?"
                </p>
              </div>
            </div>

            <div className="contact-constellation">
              <h3>Connect Across Worlds:</h3>
              <div className="contact-links">
                <a href="mailto:your@email.com" className="contact-link">
                  📧 Send Message
                </a>
                <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" className="contact-link">
                  💼 LinkedIn Portal
                </a>
                <a href="https://github.com/yourprofile" target="_blank" rel="noopener noreferrer" className="contact-link">
                  🌟 GitHub Galaxy
                </a>
              </div>
            </div>

            <div className="story-controls">
              <button className="restart-btn" onClick={onRestart}>
                ↻ Begin Another Story
              </button>
            </div>
          </div>
        </div>

        <div className="subway-ambiance">
          <div className="tunnel-lights">
            {[...Array(20)].map((_, i) => (
              <div 
                key={i} 
                className="tunnel-light"
                style={{
                  left: `${i * 10}%`,
                  animationDelay: `${i * 0.1}s`
                }}
              ></div>
            ))}
          </div>
        </div>
      </div>

      <div className="credits-scroll">
        <div className="credits-content">
          <p>A Portfolio Story Inspired by</p>
          <p>「 Omniscient Reader's Viewpoint 」</p>
          <p>Thank you for reading.</p>
        </div>
      </div>
    </div>
  );
};

export default ORVSubwayEnding;
