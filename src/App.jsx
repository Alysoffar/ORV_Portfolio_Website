
import React, { useState } from 'react';
import './App.css';
import AstronautGreeting from './components/AstronautGreeting';
import ORVStarWorld from './components/ORVStarWorld';
import ORVSubwayEnding from './components/ORVSubwayEnding';
import SimpleStarMap3D from './components/SimpleStarMap3D';

function App() {
  const [currentScene, setCurrentScene] = useState('greeting'); // greeting, starmap, world, ending
  const [currentWorld, setCurrentWorld] = useState(1);
  
  const totalWorlds = 3; // AI, Django, AWS

  const handleBeginJourney = () => {
    setCurrentScene('starmap');
  };

  const handleWorldSelect = (worldId) => {
    setCurrentWorld(worldId);
    setCurrentScene('world');
  };

  const handleExploreWorld = () => {
    // Could add detailed world exploration here
    console.log(`Exploring world ${currentWorld} in detail...`);
  };

  const handleNextWorld = () => {
    if (currentWorld < totalWorlds) {
      setCurrentWorld(currentWorld + 1);
    } else {
      // Journey complete, go to subway ending
      setCurrentScene('ending');
    }
  };

  const handleBackToStarMap = () => {
    setCurrentScene('starmap');
  };

  const handleRestartJourney = () => {
    setCurrentScene('greeting');
    setCurrentWorld(1);
  };

  return (
    <div className="cosmic-portfolio">
      {currentScene === 'greeting' && (
        <AstronautGreeting onComplete={handleBeginJourney} />
      )}
      
      {currentScene === 'starmap' && (
        <div className="starmap-scene">
          <h1 className="scene-title">「 Choose Your Destination 」</h1>
          <p className="scene-description">Click on a world to explore its mysteries...</p>
          <SimpleStarMap3D onWorldSelect={handleWorldSelect} />
        </div>
      )}
      
      {currentScene === 'world' && (
        <ORVStarWorld 
          world={currentWorld}
          onExplore={handleExploreWorld}
          onNext={handleNextWorld}
          onBack={handleBackToStarMap}
        />
      )}
      
      {currentScene === 'ending' && (
        <ORVSubwayEnding onRestart={handleRestartJourney} />
      )}
    </div>
  );
}

export default App;
