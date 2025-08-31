import React from 'react';
import './ConstellationLinks.css';

const ConstellationLinks = ({ skills }) => (
  <svg className="constellation-svg" width="100%" height="500">
    {/* Example: draw lines between related skills */}
    <line x1="100" y1="100" x2="200" y2="200" stroke="#fff" strokeWidth="2" />
    {/* Add more lines dynamically based on skill relationships */}
  </svg>
);

export default ConstellationLinks;
