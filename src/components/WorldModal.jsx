import React from 'react';
import './WorldModal.css';

const WorldModal = ({ world, onClose }) => {
  if (!world) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h2 className="modal-title">{world.name}</h2>
        <p className="modal-desc">{world.desc}</p>
        {world.link && <a href={world.link} target="_blank" rel="noopener noreferrer" className="modal-link">View Project</a>}
        <button className="close-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default WorldModal;
