import { Check, MapPin, ShieldCheck, Tent, X } from 'lucide-react';
import { COVERAGE_STRIP } from '../data/glossaryAndRoute';
import { PROGRAM_DATA, UI_STRINGS } from '../data/programContent';
import { GlossaryChipStrip } from './GlossarySheet';
import { GuidedQuestionsBlock } from './GuidedQuestionsBlock';

export function StayView({
  lang,
  onSelectGlossaryTerm,
  onSelectQuestion,
  onNavigateTab,
}) {
  const t = UI_STRINGS[lang].stay;
  const cov = COVERAGE_STRIP[lang];

  return (
    <div className="view-enter">
      <div className="section-head">
        <h1 className="section-title">{t.title}</h1>
        <p className="section-subtitle">{t.subtitle}</p>
      </div>

      {/* Included / Excluded / Optional Strip */}
      <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div>
          <span className="track-badge">{cov.includedTitle}</span>
          <div className="chip-list">
            {cov.includedItems.map((it, i) => (
              <div key={i} className="bullet-item" style={{ fontSize: '0.79rem' }}>
                <Check size={14} className="bullet-icon" />
                <span>{it}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bento-grid-2" style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 10 }}>
          <div>
            <span className="track-badge danger">{cov.excludedTitle}</span>
            <div className="chip-list">
              {cov.excludedItems.map((it, i) => (
                <div key={i} className="bullet-item" style={{ fontSize: '0.77rem' }}>
                  <X size={13} color="var(--accent-danger)" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>{it}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className="track-badge gold">{cov.optionalTitle}</span>
            <div className="chip-list">
              {cov.optionalItems.map((it, i) => (
                <div key={i} className="bullet-item" style={{ fontSize: '0.77rem' }}>
                  <Check size={13} color="var(--accent-gold-ink)" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>{it}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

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
      <section style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
        <h2 className="section-title" style={{ fontSize: '0.98rem' }}>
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

      <GlossaryChipStrip lang={lang} onSelectTerm={onSelectGlossaryTerm} />

      <GuidedQuestionsBlock
        pageId="stay"
        lang={lang}
        onSelectQuestion={onSelectQuestion}
        onNavigateTab={onNavigateTab}
      />
    </div>
  );
}
