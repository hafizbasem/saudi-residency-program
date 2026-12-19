import { CheckCircle2, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  ADVANTAGE_CATEGORIES,
  ADVANTAGE_CATEGORY_MAP,
} from '../data/glossaryAndRoute';
import { PROGRAM_DATA, UI_STRINGS } from '../data/programContent';
import { normalizeSearchText } from '../lib/searchAndPrefs';
import { BudgetCalculator } from './BudgetCalculator';
import { GuidedQuestionsBlock } from './GuidedQuestionsBlock';

export function CostsView({ lang, onSelectQuestion, onNavigateTab }) {
  const t = UI_STRINGS[lang].costs;
  const [activePillar, setActivePillar] = useState(PROGRAM_DATA.costPillars[0].id);
  const [advCategory, setAdvCategory] = useState('all');
  const [query, setQuery] = useState('');

  const currentPillar =
    PROGRAM_DATA.costPillars.find((p) => p.id === activePillar) ||
    PROGRAM_DATA.costPillars[0];

  const filteredAdvantages = useMemo(() => {
    const nq = normalizeSearchText(query, lang);
    return PROGRAM_DATA.advantages.filter((adv) => {
      if (advCategory !== 'all' && ADVANTAGE_CATEGORY_MAP[adv.id] !== advCategory) {
        return false;
      }
      if (!nq) return true;
      const hay = normalizeSearchText(`${adv.title[lang]} ${adv.body[lang]}`, lang);
      return hay.includes(nq);
    });
  }, [lang, advCategory, query]);

  return (
    <div className="view-enter">
      <div className="section-head">
        <h1 className="section-title">{t.title}</h1>
        <p className="section-subtitle">{t.subtitle}</p>
      </div>

      {/* Live Family & Group Budget Calculator */}
      <BudgetCalculator lang={lang} />

      {/* Cost Breakdown Pillars */}
      <section className="card">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 8,
            marginBottom: 10,
          }}
        >
          <h2 className="section-title" style={{ fontSize: '0.96rem' }}>
            {t.pillarsTitle}
          </h2>
          <span className="track-badge" style={{ marginBottom: 0 }}>
            $9,450
          </span>
        </div>

        <div className="pillar-tabs" role="tablist">
          {PROGRAM_DATA.costPillars.map((pillar) => (
            <button
              key={pillar.id}
              type="button"
              className={`pillar-tab ${activePillar === pillar.id ? 'active' : ''}`}
              onClick={() => setActivePillar(pillar.id)}
            >
              ({pillar.number}) {pillar.title[lang]}
            </button>
          ))}
        </div>

        <div className="chip-list" style={{ marginTop: 12 }}>
          {currentPillar.items.map((item, idx) => (
            <div key={idx} className="bullet-item">
              <CheckCircle2 size={15} className="bullet-icon" />
              <span>{item[lang]}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Filterable & Searchable 19 Competitive Advantages */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
        <div className="section-head">
          <h2 className="section-title" style={{ fontSize: '0.98rem' }}>
            {t.advantagesTitle}
          </h2>
        </div>

        <div className="pillar-tabs" role="tablist">
          {ADVANTAGE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`pillar-tab ${advCategory === cat.id ? 'active' : ''}`}
              onClick={() => setAdvCategory(cat.id)}
            >
              {cat.label[lang]}
            </button>
          ))}
        </div>

        <div className="search-box">
          <Search size={16} />
          <input
            type="search"
            className="search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
          />
        </div>

        {filteredAdvantages.length === 0 ? (
          <div className="card-compact" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
            {t.noResults}
          </div>
        ) : (
          filteredAdvantages.map((adv) => (
            <article key={adv.id} className="adv-card">
              <div className="adv-header">
                <span className="adv-num">{adv.id}</span>
                <div className="adv-title">{adv.title[lang]}</div>
              </div>
              <p className="adv-body">{adv.body[lang]}</p>
            </article>
          ))
        )}
      </section>

      <GuidedQuestionsBlock
        pageId="costs"
        lang={lang}
        onSelectQuestion={onSelectQuestion}
        onNavigateTab={onNavigateTab}
      />
    </div>
  );
}
