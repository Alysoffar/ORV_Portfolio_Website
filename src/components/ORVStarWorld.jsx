import React from 'react';
import './ORVStarWorld.css';
import SimpleCharacter3D from './SimpleCharacter3D';

const ORVStarWorld = ({ world, onExplore, onNext, onBack }) => {
  const worldData = {
    1: {
      name: "🌟 The AI Constellation",
      title: "Machine Learning & AI Development",
      story: "In this digital realm, Kim Dokja analyzes infinite scenarios and possibilities through the lens of artificial intelligence...",
      experiences: [
        "Built intelligent recommendation systems",
        "Developed computer vision applications", 
        "Created natural language processing tools",
        "Implemented deep learning neural networks"
      ],
      artifact: "🧠 Neural Network Codex",
      character: "Kim Dokja - The Omniscient Reader who processes all data"
    },
    2: {
      name: "🌍 Django World", 
      title: "Full-Stack Web Development",
      story: "Han Sooyoung weaves stories through code, creating web applications that bring narratives to life...",
      experiences: [
        "Architected scalable web applications",
        "Implemented RESTful APIs and microservices",
        "Built responsive user interfaces with React",
        "Optimized database performance and queries"
      ],
      artifact: "⚡ Web Framework Mastery",
      character: "Han Sooyoung - The Author who writes digital worlds"
    },
    3: {
      name: "☁️ The Cloud Realm",
      title: "AWS & Cloud Architecture", 
      story: "Sun Wukong soars through cloud infrastructure with his 72 transformations, mastering every cloud service...",
      experiences: [
        "Deployed serverless applications on AWS Lambda",
        "Managed container orchestration with ECS/EKS", 
        "Implemented CI/CD pipelines and DevOps practices",
        "Optimized cloud costs and performance monitoring"
      ],
      artifact: "🔧 Cloud Architect's Golden Staff",
      character: "Sun Wukong - The Monkey King who rules the clouds"
    }
  };

  const currentWorld = worldData[world] || worldData[1];

  return (
    <div className="orv-star-world">
      <div className="cosmic-background">
        <div className="floating-particles">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}
            />
          ))}
        </div>

        <div className="world-content">
          <div className="world-header">
            <h1 className="world-name">{currentWorld.name}</h1>
            <h2 className="world-title">「 {currentWorld.title} 」</h2>
          </div>

          <div className="world-story">
            <p className="story-text">{currentWorld.story}</p>
          </div>

          <SimpleCharacter3D worldId={world} />

          <div className="experiences-list">
            <h3>Skills Acquired:</h3>
            {currentWorld.experiences.map((exp, i) => (
              <div key={i} className="experience-item" style={{animationDelay: `${i * 0.5}s`}}>
                ✦ {exp}
              </div>
            ))}
          </div>

          <div className="world-artifact">
            <div className="artifact-glow">
              <span className="artifact-icon">{currentWorld.artifact}</span>
            </div>
            <p className="character-info">{currentWorld.character}</p>
          </div>

          <div className="world-navigation">
            <button className="back-btn" onClick={onBack}>
              ← Star Map
            </button>
            <button className="explore-btn" onClick={onExplore}>
              Explore Deeper
            </button>
            <button className="continue-btn" onClick={onNext}>
              Continue Journey →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ORVStarWorld;
