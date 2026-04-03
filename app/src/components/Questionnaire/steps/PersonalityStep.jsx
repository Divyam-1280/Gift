import { useGift } from '../../../context/GiftContext';

const personalityTraits = [
  { emoji: '🎨', label: 'Creative' },
  { emoji: '📖', label: 'Intellectual' },
  { emoji: '🏃', label: 'Adventurous' },
  { emoji: '🏡', label: 'Homebody' },
  { emoji: '🎭', label: 'Social Butterfly' },
  { emoji: '🧘', label: 'Calm & Mindful' },
  { emoji: '😂', label: 'Humorous' },
  { emoji: '💪', label: 'Ambitious' },
  { emoji: '🌿', label: 'Nature Lover' },
  { emoji: '🔧', label: 'Practical' },
  { emoji: '✨', label: 'Sentimental' },
  { emoji: '🎵', label: 'Musical' },
  { emoji: '🍳', label: 'Foodie' },
  { emoji: '🎮', label: 'Gamer' },
  { emoji: '📱', label: 'Tech-Savvy' },
  { emoji: '🐾', label: 'Animal Lover' },
  { emoji: '💃', label: 'Energetic' },
  { emoji: '🧩', label: 'Analytical' },
  { emoji: '🌍', label: 'Traveler' },
  { emoji: '🎪', label: 'Spontaneous' },
];

export default function PersonalityStep() {
  const { answers, updateAnswer, nextStep } = useGift();

  const toggleTrait = (trait) => {
    const current = answers.personality || [];
    if (current.includes(trait)) {
      updateAnswer('personality', current.filter(t => t !== trait));
    } else if (current.length < 6) {
      updateAnswer('personality', [...current, trait]);
    }
  };

  const canContinue = (answers.personality || []).length >= 2;

  return (
    <div className="step">
      <h2 className="step-title">What are they like? ✨</h2>
      <p className="step-subtitle">
        Select 2-6 traits that best describe their personality
      </p>

      <div className="step-tag-grid">
        {personalityTraits.map((trait) => (
          <button
            key={trait.label}
            className={`step-tag ${(answers.personality || []).includes(trait.label) ? 'step-tag--selected' : ''}`}
            onClick={() => toggleTrait(trait.label)}
          >
            {trait.emoji} {trait.label}
          </button>
        ))}
      </div>

      <p style={{
        textAlign: 'center',
        fontSize: '0.85rem',
        color: 'var(--text-tertiary)',
        marginBottom: '8px'
      }}>
        Selected: {(answers.personality || []).length} / 6
      </p>

      <div className="step-actions">
        <button
          className="step-next-btn"
          disabled={!canContinue}
          onClick={nextStep}
          id="step2-next"
        >
          Continue →
        </button>
      </div>
    </div>
  );
}
