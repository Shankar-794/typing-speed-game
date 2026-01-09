// TypingArea.jsx
import React from 'react';

const TypingArea = ({ text, userInput, isGameActive, handleTyping, handleKeyDown, inputRef }) => {
  // ... (renderStyledText logic stays the same) ...
  const renderStyledText = () => {
    return text.split("").map((char, index) => {
      let color = "#333"; 
      if (index < userInput.length) {
        color = char === userInput[index] ? "#22c55e" : "#ef4444"; 
      }
      return (
        <span key={index} style={{ color: color, fontWeight: index < userInput.length ? 'bold' : 'normal' }}>
          {char}
        </span>
      );
    });
  };

  return (
    <div>
      <div className="text-display">
        {!isGameActive && userInput === "" ? "Click Start to Begin!" : renderStyledText()}
      </div>

      <textarea
        className="input-field"
        ref={inputRef}
        value={userInput}
        onChange={handleTyping}
        onKeyDown={handleKeyDown} /* NEW: Detect Key Presses */
        disabled={!isGameActive}
        placeholder="Type here..."
      />
    </div>
  );
};

export default TypingArea;