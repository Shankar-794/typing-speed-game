// Stats.jsx
import React from 'react';

const Stats = ({ timeLeft, wpm, accuracy }) => {
  return (
    <div className="stats-box">
      <div>⏱️ Time: {timeLeft}s</div>
      <div>⚡ WPM: {wpm}</div>
      <div>🎯 Accuracy: {accuracy}%</div>
    </div>
  );
};

export default Stats;