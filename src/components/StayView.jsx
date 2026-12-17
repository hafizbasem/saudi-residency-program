import { Check, MapPin, ShieldCheck, Tent } from 'lucide-react';
import { PROGRAM_DATA, UI_STRINGS } from '../data/programContent';
import { GuidedQuestionsBlock } from './GuidedQuestionsBlock';

export function StayView({ lang, onSelectQuestion, onNavigateTab }) {
  const t = UI_STRINGS[lang].stay;

  return (
    <div className="view-enter">
      <div className="section-head">
        <h1 className="section-title">{t.title}</h1>
        <p className="section-subtitle">{t.subtitle}</p>
      </div>

      {/* Arafat Camp Specs Card */}
      <section className="arafat-card">
        <h2 className="arafat-title">
          <Tent size={18} />
          <span>{t.arafatTitle}</span>
        </h2>
        <div className="arafat-grid">
          {PROGRAM_DATA.arafatSpecs.map((spec, idx) => (
            <div key={idx} className="arafat-item">
              <Check size={15} color="#f2cf7e" />
              <span>{spec[lang]}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Stay & Guarantee Details */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <h2 className="section-title" style={{ fontSize: '1rem' }}>
          {t.detailsTitle}
        </h2>

        {PROGRAM_DATA.stayDetails.map((detail, idx) => {
          const isCommitment = idx === PROGRAM_DATA.stayDetails.length - 1;
          return (
            <article key={idx} className="card-compact">
              <div className="stay-card-label">
                {isCommitment ? <ShieldCheck size={15} /> : <MapPin size={15} />}
                <span>{detail.label[lang]}</span>
              </div>
              <p className="stay-card-text">{detail.text[lang]}</p>
            </article>
          );
        })}
      </section>

      <GuidedQuestionsBlock
        pageId="stay"
        lang={lang}
        onSelectQuestion={onSelectQuestion}
        onNavigateTab={onNavigateTab}
      />
    </div>
  );
}
