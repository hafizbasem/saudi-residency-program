import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { WORK_VISA_EXPLAINER } from '../data/explainerCards';

export function WorkVisaExplainerDeck({ lang }) {
  const data = WORK_VISA_EXPLAINER[lang];
  const [activeIdx, setActiveIdx] = useState(0);
  const touchStartXRef = useRef(null);
  const currentCard = data.cards[activeIdx] || data.cards[0];

  const handleNext = () => setActiveIdx((prev) => (prev + 1) % data.cards.length);
  const handlePrev = () =>
    setActiveIdx((prev) => (prev - 1 + data.cards.length) % data.cards.length);

  const onTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(dx) < 42) return;
    const isRtl = lang === 'ar';
    if ((dx < 0 && !isRtl) || (dx > 0 && isRtl)) handleNext();
    else handlePrev();
  };

  return (
    <section className="explainer-shell">
      <div className="section-head">
        <h2 className="section-title" style={{ fontSize: '0.98rem' }}>
          {data.heading}
        </h2>
        <p className="section-subtitle">{data.subheading}</p>
      </div>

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

      <div
        key={currentCard.id}
        className="explainer-card"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
          }}
        >
          <span className="track-badge" style={{ marginBottom: 0 }}>
            <ShieldCheck size={12} />
            <span>{currentCard.badge}</span>
          </span>
          <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--text-muted)' }}>
            {activeIdx + 1} / {data.cards.length}
          </span>
        </div>

        <h3 className="explainer-card-title">{currentCard.title}</h3>
        <p className="explainer-card-summary">{currentCard.summary}</p>

        <div className="chip-list">
          {currentCard.bullets.map((b, idx) => (
            <div key={idx} className="bullet-item">
              <CheckCircle2 size={14} className="bullet-icon" />
              <span>{b}</span>
            </div>
          ))}
        </div>

        <div className="explainer-dots" aria-hidden="true" style={{ marginTop: 4 }}>
          {data.cards.map((c, idx) => (
            <span
              key={c.id}
              className={`explainer-dot ${activeIdx === idx ? 'active' : ''}`}
            />
          ))}
        </div>

        <button type="button" className="secondary-btn" onClick={handleNext}>
          <span>
            {data.nextCardBtn}: {data.cards[(activeIdx + 1) % data.cards.length].tabLabel}
          </span>
          <ArrowRight size={14} className="qa-arrow" />
        </button>
      </div>
    </section>
  );
}
