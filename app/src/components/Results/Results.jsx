import { useState } from 'react';
import { useGift } from '../../context/GiftContext';
import './Results.css';

const categoryIcons = {
  'Experience': '🎭',
  'Handmade': '🎨',
  'Creative': '✨',
  'Memory': '📸',
  'Adventure': '🏔️',
  'Learning': '📚',
  'Custom': '🎁',
  'Wellness': '🧘',
  'Technology': '💻',
  'Food': '🍳',
};

function ConfidenceMeter({ score }) {
  const getColor = () => {
    if (score >= 90) return 'var(--accent-teal)';
    if (score >= 80) return 'var(--accent-gold)';
    if (score >= 70) return 'var(--accent-purple)';
    return 'var(--accent-rose)';
  };

  return (
    <div className="confidence-meter">
      <div className="confidence-track">
        <div
          className="confidence-fill"
          style={{ width: `${score}%`, background: getColor() }}
        ></div>
      </div>
      <span className="confidence-label" style={{ color: getColor() }}>
        {score}% match
      </span>
    </div>
  );
}

function GiftCard({ gift, index }) {
  const [expanded, setExpanded] = useState(false);

  const icon = categoryIcons[gift.category] || '🎁';

  return (
    <div
      className="result-card glass-card"
      style={{ animationDelay: `${index * 0.15}s` }}
    >
      <div className="result-card-header">
        <span className="result-card-icon">{icon}</span>
        <div className="result-card-meta">
          <span className="result-card-category">{gift.category}</span>
          <span className="result-card-budget">{gift.budgetRange}</span>
        </div>
      </div>

      <h3 className="result-card-title">{gift.title}</h3>
      <p className="result-card-desc">{gift.description}</p>

      <ConfidenceMeter score={gift.confidenceScore || 85} />

      <button
        className="result-card-toggle"
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? '▲ Show less' : '▼ Why this gift?'}
      </button>

      {expanded && (
        <div className="result-card-details">
          <div className="result-card-why">
            <h4>💡 Why it resonates</h4>
            <p>{gift.whyItResonates}</p>
          </div>

          <div className="result-card-tips">
            <h4>✨ Personalization tips</h4>
            <ul>
              {(gift.personalizationTips || []).map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Results() {
  const { results, answers, startOver, generateGifts, setView } = useGift();

  if (!results || results.length === 0) {
    return (
      <div className="results">
        <div className="results-empty">
          <span style={{ fontSize: '3rem' }}>😔</span>
          <h2>Something went wrong</h2>
          <p>We couldn't generate suggestions. Please try again.</p>
          <button className="btn-primary" onClick={startOver}>
            <span>Start Over</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="results">
      {/* Header */}
      <div className="results-header">
        <button className="q-back-btn" onClick={() => setView('questionnaire')}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          Edit Answers
        </button>
        <div className="results-header-info">
          <span className="landing-nav-icon">🎁</span>
          <span className="landing-nav-name">GiftWhisperer</span>
        </div>
        <button className="q-back-btn" onClick={startOver}>
          🔄 Start Over
        </button>
      </div>

      {/* Title */}
      <div className="results-title-section">
        <h1 className="results-title">
          Gift ideas {answers.recipientName ? `for ${answers.recipientName}` : 'curated for you'} ✨
        </h1>
        <p className="results-subtitle">
          Here are {results.length} thoughtful gift concepts crafted by AI, 
          each with a personal touch based on everything you shared.
        </p>
      </div>

      {/* Gift Cards */}
      <div className="results-grid">
        {results.map((gift, index) => (
          <GiftCard key={index} gift={gift} index={index} />
        ))}
      </div>

      {/* Actions */}
      <div className="results-actions">
        <button className="btn-primary" onClick={generateGifts} id="regenerate-btn">
          <span>🔄 Generate New Ideas</span>
        </button>
        <button className="btn-secondary" onClick={startOver}>
          Start Fresh
        </button>
      </div>

      {/* Footer */}
      <div className="results-footer">
        <p>
          Remember: The best gift is the thought behind it. 
          These concepts are starting points — add your personal touch to make them unforgettable. 💝
        </p>
      </div>
    </div>
  );
}
