// App.jsx
import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import Stats from './components/Stats';
import TypingArea from './components/TypingArea';

const SENTENCES = [
  "The quick brown fox jumps over the lazy dog.",
  "React makes it painless to create interactive UIs.",
  "Components let you split the UI into independent pieces.",
  "Hooks allow you to use state and other features."
];

const App = () => {
  // State
  const [text, setText] = useState("");
  const [userInput, setUserInput] = useState("");
  const [timeLeft, setTimeLeft] = useState(30);
  const [isGameActive, setIsGameActive] = useState(false);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(0);

  const inputRef = useRef(null);

  // Game Loop (Timer)
  useEffect(() => {
    let interval = null;
    if (isGameActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      clearInterval(interval);
      setIsGameActive(false);
      calculateResults();
    }
    return () => clearInterval(interval);
  }, [isGameActive, timeLeft]);

  // Logic Functions
  const startGame = () => {
    const randomSentence = SENTENCES[Math.floor(Math.random() * SENTENCES.length)];
    setText(randomSentence);
    setUserInput("");
    setTimeLeft(30);
    setIsGameActive(true);
    setWpm(0);
    setAccuracy(0);
    inputRef.current.focus();
  };


  const handleKeyDown = (e) => {
    // If key is Backspace, kill the event
    if (e.key === "Backspace") {
      e.preventDefault();
    }
  };
  // --- UPDATED LOGIC: Handle Typing & Check Finish ---
  const handleTyping = (e) => {
    const value = e.target.value;
    setUserInput(value);

    // LOGIC: Did they finish the sentence?
    if (value.length === text.length) {
      setIsGameActive(false); // Stop the game loop
      calculateResults(value, timeLeft); // Calculate immediately
    }
  };

  // --- UPDATED LOGIC: Dynamic Math ---
  const calculateResults = (currentInput = userInput, currentTimeLeft = timeLeft) => {
    // 1. Calculate time used (30 - remaining time)
    // If they finished in 5 seconds, timeUsed is 25s.
    const timeUsed = 30 - currentTimeLeft;

    // Avoid division by zero if they type instantly (edge case)
    const timeInMinutes = timeUsed > 0 ? timeUsed / 60 : 0.01;

    // 2. WPM Calculation
    const words = currentInput.trim().split(" ").length;
    const calculatedWpm = Math.round(words / timeInMinutes);

    // 3. Accuracy Calculation
    let correctChars = 0;
    for (let i = 0; i < currentInput.length; i++) {
      if (currentInput[i] === text[i]) correctChars++;
    }
    const calculatedAccuracy = currentInput.length > 0
      ? Math.round((correctChars / currentInput.length) * 100)
      : 0;

    setWpm(calculatedWpm);
    setAccuracy(calculatedAccuracy);
  };

  return (
    <div className="container">
      <h2>🚀 Hard Mode Typer</h2>

      <Stats timeLeft={timeLeft} wpm={wpm} accuracy={accuracy} />

      <TypingArea
        text={text}
        userInput={userInput}
        isGameActive={isGameActive}
        handleTyping={handleTyping}
        handleKeyDown={handleKeyDown} /* Pass the new prop */
        inputRef={inputRef}
      />

      <button className="btn-primary" onClick={startGame}>
        {isGameActive ? "Restart Game" : "Start Game"}
      </button>
    </div>
  );
};

export default App;