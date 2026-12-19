import { CalendarClock, CheckCircle2, ChevronDown, ChevronUp, Circle } from 'lucide-react';
import { useState } from 'react';
import { PROGRAM_DATA, UI_STRINGS } from '../data/programContent';
import { GuidedQuestionsBlock } from './GuidedQuestionsBlock';
import { RouteMapWidget } from './RouteMapWidget';

const MARK_LABELS = {
  tr: { done: 'Okudum', mark: 'Okudum olarak işaretle' },
  ar: { done: 'تم الاطلاع', mark: 'تحديد كمقروء' },
  en: { done: 'Read', mark: 'Mark as read' },
};

export function TimelineView({
  lang,
  readSteps,
  onToggleReadStep,
  onSelectQuestion,
  onNavigateTab,
}) {
  const [openStep, setOpenStep] = useState(1);
  const t = UI_STRINGS[lang].timeline;
  const ml = MARK_LABELS[lang];

  return (
    <div className="view-enter">
      <div className="section-head">
        <h1 className="section-title">{t.title}</h1>
        <p className="section-subtitle">{t.subtitle}</p>
      </div>

      {/* Interactive Offline SVG Route & State Bus Map */}
      <RouteMapWidget lang={lang} />

      {/* Accordion 7-Step Timeline */}
      <div className="timeline-list">
        {PROGRAM_DATA.timeline.map((item) => {
          const isOpen = openStep === item.step;
          const isDone = readSteps.includes(item.step);

          return (
            <article key={item.step} className="timeline-card">
              <button
                type="button"
                className="timeline-top-btn"
                onClick={() => setOpenStep(isOpen ? null : item.step)}
                aria-expanded={isOpen}
              >
                <div
                  className="timeline-marker"
                  style={isDone ? { opacity: 0.7 } : undefined}
                >
                  {isDone ? '✓' : item.step}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="timeline-timing">
                    <CalendarClock size={12} />
                    <span>{item.timing[lang]}</span>
                  </div>
                  <h2 className="timeline-stage">{item.stage[lang]}</h2>
                </div>
                {isOpen ? (
                  <ChevronUp size={18} color="var(--text-muted)" />
                ) : (
                  <ChevronDown size={18} color="var(--text-muted)" />
                )}
              </button>

              {isOpen && (
                <div style={{ paddingInlineStart: 41, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <p className="timeline-desc">{item.description[lang]}</p>
                  <button
                    type="button"
                    className="secondary-btn"
                    style={{ alignSelf: 'flex-start', minHeight: 36, padding: '6px 11px', fontSize: '0.75rem' }}
                    onClick={() => onToggleReadStep(item.step)}
                  >
                    {isDone ? (
                      <CheckCircle2 size={15} color="var(--bg-emerald)" />
                    ) : (
                      <Circle size={15} color="var(--text-muted)" />
                    )}
                    <span>{isDone ? ml.done : ml.mark}</span>
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <GuidedQuestionsBlock
        pageId="timeline"
        lang={lang}
        onSelectQuestion={onSelectQuestion}
        onNavigateTab={onNavigateTab}
      />
    </div>
  );
}
