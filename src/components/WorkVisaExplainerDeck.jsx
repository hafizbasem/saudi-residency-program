import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  CreditCard,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { WORK_VISA_EXPLAINER } from '../data/explainerCards';

export function WorkVisaExplainerDeck({ lang }) {
  const data = WORK_VISA_EXPLAINER[lang];
  const [activeIdx, setActiveIdx] = useState(0);
  const currentCard = data.cards[activeIdx] || data.cards[0];

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % data.cards.length);
  };

  return (
    <section className="explainer-shell">
      <div className="explainer-top">
        <span className="explainer-eyebrow">
          <Sparkles size={12} />
          <span>{data.eyebrow}</span>
        </span>
        <h2 className="explainer-heading">{data.heading}</h2>
        <p className="explainer-sub">{data.subheading}</p>
      </div>

      {/* Visual Official Status Pass Preview */}
      <div className="status-pass-strip">
        <div className="status-pass-label">
          <CreditCard size={14} />
          <span>{data.idPreviewTitle}</span>
        </div>
        <div className="status-pass-chips">
          {data.idChips.map((chip, idx) => (
            <span key={idx} className="status-pass-chip">
              <BadgeCheck size={12} />
              <span>{chip}</span>
            </span>
          ))}
        </div>
      </div>

      {/* 3-Step Interactive Pill Switcher */}
      <div className="explainer-tabs" role="tablist">
        {data.cards.map((card, idx) => (
          <button
            key={card.id}
            type="button"
            className={`explainer-tab ${activeIdx === idx ? 'active' : ''}`}
            onClick={() => setActiveIdx(idx)}
          >
            {card.tabLabel}
          </button>
        ))}
      </div>

      {/* Animated Active Card */}
      <div key={currentCard.id} className="explainer-card">
        <div className="explainer-card-head">
          <span className="track-badge" style={{ marginBottom: 0 }}>
            <ShieldCheck size={12} />
            <span>{currentCard.badge}</span>
          </span>
          <span className="explainer-step-counter">
            {activeIdx + 1} / {data.cards.length}
          </span>
        </div>

        <h3 className="explainer-card-title">{currentCard.title}</h3>
        <p className="explainer-card-summary">{currentCard.summary}</p>

        <div className="chip-list">
          {currentCard.bullets.map((b, idx) => (
            <div key={idx} className="bullet-item">
              <CheckCircle2 size={15} className="bullet-icon" />
              <span>{b}</span>
            </div>
          ))}
        </div>

        <button
          type="button"
          className="explainer-next-btn"
          onClick={handleNext}
        >
          <span>{data.nextCardBtn}: {data.cards[(activeIdx + 1) % data.cards.length].tabLabel}</span>
          <ArrowRight size={15} className="qa-arrow" />
        </button>
      </div>
    </section>
  );
}
