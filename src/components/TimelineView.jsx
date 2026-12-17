import { CalendarClock } from 'lucide-react';
import { PROGRAM_DATA, UI_STRINGS } from '../data/programContent';
import { GuidedQuestionsBlock } from './GuidedQuestionsBlock';

export function TimelineView({ lang, onSelectQuestion, onNavigateTab }) {
  const t = UI_STRINGS[lang].timeline;

  return (
    <div className="view-enter">
      <div className="section-head">
        <h1 className="section-title">{t.title}</h1>
        <p className="section-subtitle">{t.subtitle}</p>
      </div>

      <div className="timeline-list">
        {PROGRAM_DATA.timeline.map((item) => (
          <article key={item.step} className="timeline-card">
            <div className="timeline-marker">{item.step}</div>
            <div className="timeline-content">
              <div className="timeline-timing">
                <CalendarClock size={12} />
                <span>{item.timing[lang]}</span>
              </div>
              <h2 className="timeline-stage">{item.stage[lang]}</h2>
              <p className="timeline-desc">{item.description[lang]}</p>
            </div>
          </article>
        ))}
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
