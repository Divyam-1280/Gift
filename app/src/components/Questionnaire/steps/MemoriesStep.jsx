import { useGift } from '../../../context/GiftContext';

export default function MemoriesStep() {
  const { answers, updateAnswer, nextStep } = useGift();

  return (
    <div className="step">
      <h2 className="step-title">The personal touch 💭</h2>
      <p className="step-subtitle">
        Share anything personal — this is what makes your gift truly special
      </p>

      <div className="step-field">
        <label className="step-label">
          Shared memories or inside jokes
        </label>
        <textarea
          className="step-textarea"
          placeholder="e.g., We always joke about that time we got lost hiking... She's been talking about wanting to learn pottery... He just started a new chapter in life after switching careers..."
          value={answers.memories}
          onChange={(e) => updateAnswer('memories', e.target.value)}
          id="memories-input"
          rows={4}
        />
        <p style={{
          fontSize: '0.8rem',
          color: 'var(--text-tertiary)',
          marginTop: '8px',
          fontStyle: 'italic'
        }}>
          💡 The more context you share, the more meaningful our suggestions will be
        </p>
      </div>

      <div className="step-field">
        <label className="step-label">
          What makes them special to you?
        </label>
        <textarea
          className="step-textarea"
          placeholder="e.g., She always puts everyone else first, and I want her to feel appreciated... He's been my rock during hard times... They light up every room they walk into..."
          value={answers.special}
          onChange={(e) => updateAnswer('special', e.target.value)}
          id="special-input"
          rows={3}
        />
      </div>

      <div className="step-actions">
        <button
          className="step-next-btn"
          onClick={nextStep}
          id="step4-next"
        >
          Continue →
        </button>
      </div>
    </div>
  );
}
