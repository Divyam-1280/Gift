import { useState, useEffect } from 'react';
import './Loading.css';

const loadingMessages = [
  "Understanding what makes them special...",
  "Analyzing their personality and interests...",
  "Exploring creative gift concepts...",
  "Crafting personalized suggestions...",
  "Adding the final touches of thoughtfulness...",
  "Almost ready with your perfect gift ideas..."
];

export default function Loading() {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex(prev => (prev + 1) % loadingMessages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loading">
      <div className="loading-content">
        {/* Animated Gift Box */}
        <div className="loading-gift">
          <div className="loading-gift-box">
            <div className="loading-gift-lid">
              <div className="loading-gift-bow"></div>
            </div>
            <div className="loading-gift-body"></div>
          </div>
          <div className="loading-sparkles">
            {Array.from({ length: 8 }, (_, i) => (
              <span
                key={i}
                className="loading-sparkle"
                style={{
                  '--delay': `${i * 0.3}s`,
                  '--angle': `${i * 45}deg`,
                }}
              >✦</span>
            ))}
          </div>
        </div>

        {/* Pulsing rings */}
        <div className="loading-rings">
          <div className="loading-ring loading-ring--1"></div>
          <div className="loading-ring loading-ring--2"></div>
          <div className="loading-ring loading-ring--3"></div>
        </div>

        <h2 className="loading-title">
          <span className="gradient-text">Gemini AI</span> is thinking...
        </h2>

        <p className="loading-message" key={messageIndex}>
          {loadingMessages[messageIndex]}
        </p>

        {/* Progress dots */}
        <div className="loading-dots">
          <span className="loading-dot"></span>
          <span className="loading-dot"></span>
          <span className="loading-dot"></span>
        </div>
      </div>
    </div>
  );
}
