import { useGift } from '../../../context/GiftContext';

const relationships = [
  { emoji: '❤️', label: 'Partner / Spouse' },
  { emoji: '👨‍👩‍👧', label: 'Parent' },
  { emoji: '👶', label: 'Child' },
  { emoji: '👫', label: 'Close Friend' },
  { emoji: '👨‍👧', label: 'Sibling' },
  { emoji: '👴', label: 'Grandparent' },
  { emoji: '💼', label: 'Colleague' },
  { emoji: '🤝', label: 'Acquaintance' },
  { emoji: '📚', label: 'Teacher / Mentor' },
  { emoji: '💕', label: 'Crush' },
];

const occasions = [
  { emoji: '🎂', label: 'Birthday' },
  { emoji: '💍', label: 'Anniversary' },
  { emoji: '🎄', label: 'Holiday / Festival' },
  { emoji: '🎓', label: 'Graduation' },
  { emoji: '💐', label: 'Just Because' },
  { emoji: '🏠', label: 'Housewarming' },
  { emoji: '👶', label: 'Baby Shower' },
  { emoji: '💼', label: 'Promotion' },
  { emoji: '💔', label: 'Cheer Up' },
  { emoji: '🙏', label: 'Thank You' },
  { emoji: '🎉', label: 'Celebration' },
  { emoji: '✨', label: 'Other' },
];

export default function RelationshipStep() {
  const { answers, updateAnswer, nextStep } = useGift();

  const canContinue = answers.relationship && answers.occasion;

  return (
    <div className="step">
      <h2 className="step-title">Who is this gift for? 🎁</h2>
      <p className="step-subtitle">
        Tell us about the lucky person and what you're celebrating
      </p>

      {/* Recipient Name */}
      <div className="step-field">
        <label className="step-label">Their name (optional)</label>
        <input
          type="text"
          className="step-input"
          placeholder="e.g., Sarah, Mom, Alex..."
          value={answers.recipientName}
          onChange={(e) => updateAnswer('recipientName', e.target.value)}
          id="recipient-name"
        />
      </div>

      {/* Relationship */}
      <div className="step-field">
        <label className="step-label">Your relationship</label>
        <div className="step-grid">
          {relationships.map((rel) => (
            <button
              key={rel.label}
              className={`step-option ${answers.relationship === rel.label ? 'step-option--selected' : ''}`}
              onClick={() => updateAnswer('relationship', rel.label)}
            >
              <span>{rel.emoji}</span> {rel.label}
            </button>
          ))}
        </div>
      </div>

      {/* Occasion */}
      <div className="step-field">
        <label className="step-label">The occasion</label>
        <div className="step-grid">
          {occasions.map((occ) => (
            <button
              key={occ.label}
              className={`step-option ${answers.occasion === occ.label ? 'step-option--selected' : ''}`}
              onClick={() => updateAnswer('occasion', occ.label)}
            >
              <span>{occ.emoji}</span> {occ.label}
            </button>
          ))}
        </div>
      </div>

      {answers.occasion === 'Other' && (
        <div className="step-field">
          <label className="step-label">Tell us more about the occasion</label>
          <input
            type="text"
            className="step-input"
            placeholder="e.g., Moving abroad, Recovery, First day at work..."
            value={answers.customOccasion}
            onChange={(e) => updateAnswer('customOccasion', e.target.value)}
          />
        </div>
      )}

      <div className="step-actions">
        <button
          className="step-next-btn"
          disabled={!canContinue}
          onClick={nextStep}
          id="step1-next"
        >
          Continue →
        </button>
      </div>
    </div>
  );
}
