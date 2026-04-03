import { useGift } from '../../context/GiftContext';
import './Landing.css';

const features = [
  {
    icon: '🧠',
    title: 'Understand Deeply',
    description: 'Our AI helps you think about what truly matters to the person you care about.'
  },
  {
    icon: '✨',
    title: 'Reduce Anxiety',
    description: 'No more second-guessing. Feel confident your gift will genuinely resonate.'
  },
  {
    icon: '💝',
    title: 'Thoughtful, Not Transactional',
    description: 'We help you find the meaning behind the gift, not just a product to buy.'
  },
  {
    icon: '🤖',
    title: 'AI as Creative Partner',
    description: 'Powered by Google Gemini to interpret context and spark inspired ideas.'
  }
];

const occasions = ['🎂', '💍', '🎄', '🎓', '💐', '🏠', '👶', '🎉'];

export default function Landing() {
  const { startQuestionnaire } = useGift();

  return (
    <div className="landing">
      {/* Floating Particles */}
      <div className="landing-particles">
        {occasions.map((emoji, i) => (
          <span
            key={i}
            className="landing-particle"
            style={{
              left: `${10 + (i * 11)}%`,
              animationDelay: `${i * 1.5}s`,
              animationDuration: `${12 + i * 2}s`,
              fontSize: `${1.2 + (i % 3) * 0.4}rem`
            }}
          >
            {emoji}
          </span>
        ))}
      </div>

      {/* Navigation */}
      <nav className="landing-nav">
        <div className="landing-nav-logo">
          <span className="landing-nav-icon">🎁</span>
          <span className="landing-nav-name">GiftWhisperer</span>
        </div>
        <span className="landing-nav-badge">Powered by Gemini AI</span>
      </nav>

      {/* Hero Section */}
      <section className="landing-hero">
        <div className="landing-hero-badge">
          <span>✨</span> AI-Powered Gifting Assistant
        </div>

        <h1 className="landing-hero-title">
          Find the gift that<br />
          <span className="gradient-text">truly resonates</span>
        </h1>

        <p className="landing-hero-subtitle">
          Stop stressing over gift choices. Let AI understand the person you care about 
          and guide you to a gift that feels deeply personal and meaningful.
        </p>

        <div className="landing-hero-actions">
          <button className="btn-primary" onClick={startQuestionnaire} id="start-btn">
            <span>🎁 Start Finding the Perfect Gift</span>
          </button>
          <p className="landing-hero-hint">Takes about 2 minutes · Completely free</p>
        </div>

        {/* Stats */}
        <div className="landing-stats">
          <div className="landing-stat">
            <span className="landing-stat-number">5</span>
            <span className="landing-stat-label">Simple Questions</span>
          </div>
          <div className="landing-stat-divider"></div>
          <div className="landing-stat">
            <span className="landing-stat-number">AI</span>
            <span className="landing-stat-label">Gemini Powered</span>
          </div>
          <div className="landing-stat-divider"></div>
          <div className="landing-stat">
            <span className="landing-stat-number">4+</span>
            <span className="landing-stat-label">Gift Concepts</span>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="landing-how">
        <h2 className="landing-how-title">How it <span className="gradient-text">works</span></h2>
        <div className="landing-how-steps">
          <div className="landing-how-step">
            <div className="landing-how-step-num">01</div>
            <h3>Tell us about them</h3>
            <p>Answer a few thoughtful questions about the person you're gifting.</p>
          </div>
          <div className="landing-how-step-arrow">→</div>
          <div className="landing-how-step">
            <div className="landing-how-step-num">02</div>
            <h3>AI understands</h3>
            <p>Gemini AI interprets the context, personality, and relationship dynamics.</p>
          </div>
          <div className="landing-how-step-arrow">→</div>
          <div className="landing-how-step">
            <div className="landing-how-step-num">03</div>
            <h3>Get inspired</h3>
            <p>Receive thoughtful, personalized gift concepts with explanations.</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="landing-features">
        <h2 className="landing-features-title">
          Not just another <span className="gradient-text">gift list</span>
        </h2>
        <p className="landing-features-subtitle">
          GiftWhisperer focuses on emotional intelligence, not product catalogs.
        </p>

        <div className="landing-features-grid">
          {features.map((feature, i) => (
            <div
              className="landing-feature-card glass-card"
              key={i}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <span className="landing-feature-icon">{feature.icon}</span>
              <h3 className="landing-feature-title">{feature.title}</h3>
              <p className="landing-feature-desc">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="landing-cta">
        <div className="landing-cta-card glass-card">
          <h2>Ready to find the <span className="gradient-text">perfect gift</span>?</h2>
          <p>It only takes 2 minutes. No sign-up required.</p>
          <button className="btn-primary" onClick={startQuestionnaire} id="cta-btn">
            <span>🎁 Get Started Now</span>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <p>Made with 💝 by GiftWhisperer · Powered by Google Gemini AI</p>
      </footer>
    </div>
  );
}
