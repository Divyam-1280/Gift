import { useGift } from '../../../context/GiftContext';

const interestCategories = [
  { emoji: '📚', label: 'Reading' },
  { emoji: '🎵', label: 'Music' },
  { emoji: '🎬', label: 'Movies & TV' },
  { emoji: '🏋️', label: 'Fitness' },
  { emoji: '🎨', label: 'Art & Design' },
  { emoji: '🍳', label: 'Cooking' },
  { emoji: '🌱', label: 'Gardening' },
  { emoji: '📸', label: 'Photography' },
  { emoji: '✈️', label: 'Travel' },
  { emoji: '🎮', label: 'Gaming' },
  { emoji: '💻', label: 'Technology' },
  { emoji: '⚽', label: 'Sports' },
  { emoji: '🧶', label: 'Crafting / DIY' },
  { emoji: '🧘', label: 'Wellness' },
  { emoji: '🎸', label: 'Playing Music' },
  { emoji: '✍️', label: 'Writing' },
  { emoji: '🐾', label: 'Pets' },
  { emoji: '♟️', label: 'Board Games' },
  { emoji: '🏕️', label: 'Outdoors' },
  { emoji: '💄', label: 'Beauty & Fashion' },
  { emoji: '🚗', label: 'Cars' },
  { emoji: '🍷', label: 'Wine & Spirits' },
  { emoji: '🧪', label: 'Science' },
  { emoji: '📊', label: 'Business' },
];

export default function InterestsStep() {
  const { answers, updateAnswer, nextStep } = useGift();

  const toggleInterest = (interest) => {
    const current = answers.interests || [];
    if (current.includes(interest)) {
      updateAnswer('interests', current.filter(i => i !== interest));
    } else if (current.length < 8) {
      updateAnswer('interests', [...current, interest]);
    }
  };

  const canContinue = (answers.interests || []).length >= 1;

  return (
    <div className="step">
      <h2 className="step-title">What do they enjoy? 🎯</h2>
      <p className="step-subtitle">
        Pick their interests and hobbies (up to 8)
      </p>

      <div className="step-tag-grid">
        {interestCategories.map((interest) => (
          <button
            key={interest.label}
            className={`step-tag ${(answers.interests || []).includes(interest.label) ? 'step-tag--selected' : ''}`}
            onClick={() => toggleInterest(interest.label)}
          >
            {interest.emoji} {interest.label}
          </button>
        ))}
      </div>

      <div className="step-field">
        <label className="step-label">Anything else they love? (optional)</label>
        <input
          type="text"
          className="step-input"
          placeholder="e.g., Japanese culture, vintage watches, standup comedy..."
          value={answers.customInterests}
          onChange={(e) => updateAnswer('customInterests', e.target.value)}
          id="custom-interests"
        />
      </div>

      <div className="step-actions">
        <button
          className="step-next-btn"
          disabled={!canContinue}
          onClick={nextStep}
          id="step3-next"
        >
          Continue →
        </button>
      </div>
    </div>
  );
}
