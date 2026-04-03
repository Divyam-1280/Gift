import { useGift } from '../../../context/GiftContext';

const budgetOptions = [
  { label: '$', range: 'Under ₹500', desc: 'Thoughtful & modest' },
  { label: '$$', range: '₹500 – ₹2,000', desc: 'Sweet spot' },
  { label: '$$$', range: '₹2,000 – ₹5,000', desc: 'Premium' },
  { label: '$$$$', range: '₹5,000+', desc: 'Luxury' },
];

const deliveryOptions = [
  { emoji: '📦', label: 'Physical gift', desc: 'Something tangible they can hold' },
  { emoji: '🎭', label: 'Experience', desc: 'A memorable experience or outing' },
  { emoji: '🎨', label: 'Handmade / DIY', desc: 'Something crafted with love' },
  { emoji: '💻', label: 'Digital', desc: 'Online or digital gift' },
  { emoji: '🤷', label: 'Open to anything', desc: 'Surprise me with the best option' },
];

export default function BudgetStep() {
  const { answers, updateAnswer, generateGifts } = useGift();

  const canGenerate = answers.budget && answers.delivery;

  return (
    <div className="step">
      <h2 className="step-title">Almost there! 🎉</h2>
      <p className="step-subtitle">
        Just a few practical details to fine-tune our suggestions
      </p>

      {/* Budget */}
      <div className="step-field">
        <label className="step-label">Your budget range</label>
        <div className="budget-grid">
          {budgetOptions.map((opt) => (
            <button
              key={opt.label}
              className={`budget-option ${answers.budget === opt.label ? 'budget-option--selected' : ''}`}
              onClick={() => updateAnswer('budget', opt.label)}
            >
              <span className="budget-symbol">{opt.label}</span>
              <span className="budget-range">{opt.range}</span>
              <span className="budget-desc">{opt.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Delivery Preference */}
      <div className="step-field">
        <label className="step-label">Gift type preference</label>
        <div className="delivery-grid">
          {deliveryOptions.map((opt) => (
            <button
              key={opt.label}
              className={`step-option delivery-option ${answers.delivery === opt.label ? 'step-option--selected' : ''}`}
              onClick={() => updateAnswer('delivery', opt.label)}
            >
              <span style={{ fontSize: '1.4rem' }}>{opt.emoji}</span>
              <span style={{ fontWeight: 500 }}>{opt.label}</span>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-tertiary)' }}>{opt.desc}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="step-actions">
        <button
          className="btn-primary"
          disabled={!canGenerate}
          onClick={generateGifts}
          id="generate-btn"
          style={{ padding: '16px 40px', fontSize: '1.05rem' }}
        >
          <span>✨ Generate Gift Ideas</span>
        </button>
      </div>
    </div>
  );
}
