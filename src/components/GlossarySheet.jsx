import { BookOpen } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/glossaryAndRoute';
import { BottomSheet } from './BottomSheet';

const COPY = {
  tr: { title: 'Kısa Terimler Sözlüğü', sub: 'Anlamını görmek istediğiniz terime dokunun', close: 'Kapat' },
  ar: { title: 'قاموس المصطلحات المختصر', sub: 'اضغط على أي مصطلح لقراءة معناه سريعًا', close: 'إغلاق' },
  en: { title: 'Quick Terms Glossary', sub: 'Tap any term for a brief plain explanation', close: 'Close' },
};

export function GlossaryChipStrip({ lang, onSelectTerm }) {
  const c = COPY[lang];
  return (
    <section className="card">
      <div className="section-head" style={{ marginBottom: 10 }}>
        <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.96rem' }}>
          <BookOpen size={16} color="var(--bg-emerald)" />
          <span>{c.title}</span>
        </h2>
        <p className="section-subtitle">{c.sub}</p>
      </div>
      <div className="glossary-chips">
        {GLOSSARY_TERMS.map((g) => (
          <button
            key={g.id}
            type="button"
            className="glossary-chip"
            onClick={() => onSelectTerm(g)}
          >
            {g.term[lang]}
          </button>
        ))}
      </div>
    </section>
  );
}

export function GlossarySheet({ term, lang, onClose }) {
  return (
    <BottomSheet
      open={Boolean(term)}
      onClose={onClose}
      title={term ? term.term[lang] : ''}
      badge={
        <span className="track-badge">
          <BookOpen size={12} />
          <span>{COPY[lang].title}</span>
        </span>
      }
      closeLabel={COPY[lang].close}
    >
      {term && <p className="qa-answer-text">{term.desc[lang]}</p>}
    </BottomSheet>
  );
}
