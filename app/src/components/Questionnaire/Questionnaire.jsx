import { useGift } from '../../context/GiftContext';
import RelationshipStep from './steps/RelationshipStep';
import PersonalityStep from './steps/PersonalityStep';
import InterestsStep from './steps/InterestsStep';
import MemoriesStep from './steps/MemoriesStep';
import BudgetStep from './steps/BudgetStep';
import './Questionnaire.css';

const TOTAL_STEPS = 5;

const stepTitles = [
  'Relationship & Occasion',
  'Their Personality',
  'Interests & Hobbies',
  'Memories & Context',
  'Budget & Preferences'
];

export default function Questionnaire() {
  const { currentStep, prevStep, setView, error } = useGift();

  const steps = [
    <RelationshipStep key="relationship" />,
    <PersonalityStep key="personality" />,
    <InterestsStep key="interests" />,
    <MemoriesStep key="memories" />,
    <BudgetStep key="budget" />
  ];

  return (
    <div className="questionnaire">
      {/* Header */}
      <div className="q-header">
        <button className="q-back-btn" onClick={() => currentStep === 0 ? setView('landing') : prevStep()}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          {currentStep === 0 ? 'Home' : 'Back'}
        </button>

        <div className="q-header-info">
          <span className="q-step-label">Step {currentStep + 1} of {TOTAL_STEPS}</span>
          <span className="q-step-title">{stepTitles[currentStep]}</span>
        </div>

        <div className="q-header-spacer"></div>
      </div>

      {/* Progress Bar */}
      <div className="q-progress">
        <div className="q-progress-track">
          <div
            className="q-progress-fill"
            style={{ width: `${((currentStep + 1) / TOTAL_STEPS) * 100}%` }}
          ></div>
        </div>
        <div className="q-progress-dots">
          {Array.from({ length: TOTAL_STEPS }, (_, i) => (
            <div
              key={i}
              className={`q-progress-dot ${i <= currentStep ? 'q-progress-dot--active' : ''} ${i < currentStep ? 'q-progress-dot--done' : ''}`}
            >
              {i < currentStep ? '✓' : i + 1}
            </div>
          ))}
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="q-error">
          <span>⚠️</span> {error}
        </div>
      )}

      {/* Step Content */}
      <div className="q-content">
        <div className="q-step-container" key={currentStep}>
          {steps[currentStep]}
        </div>
      </div>
    </div>
  );
}
