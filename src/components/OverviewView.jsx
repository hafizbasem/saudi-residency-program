import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileCheck2,
  Plane,
  ShieldCheck,
  Sparkles,
  Tent,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { PROGRAM_DATA, UI_STRINGS } from '../data/programContent';
import { GuidedQuestionsBlock } from './GuidedQuestionsBlock';
import { WorkVisaExplainerDeck } from './WorkVisaExplainerDeck';

export function OverviewView({
  lang,
  onSelectFlowStage,
  onSelectQuestion,
  onNavigateTab,
}) {
  const [selectedPath, setSelectedPath] = useState('main');
  const [showAllMain, setShowAllMain] = useState(false);

  const t = UI_STRINGS[lang].overview;
  const trackStrings = UI_STRINGS[lang].tracks;
  const meta = PROGRAM_DATA.meta;
  const main = PROGRAM_DATA.mainTrack;
  const senior = PROGRAM_DATA.seniorTracks;

  const mainQuickPoints = [
    main.groups.visa[0],
    main.groups.visa[1],
    main.groups.visa[2],
    main.groups.visa[3],
    main.groups.control[0],
    main.groups.control[1],
  ];

  const groupMeta = [
    { key: 'visa', label: trackStrings.categories.visa, icon: FileCheck2 },
    { key: 'travel', label: trackStrings.categories.travel, icon: Plane },
    { key: 'hajj', label: trackStrings.categories.hajj, icon: Tent },
    { key: 'control', label: trackStrings.categories.control, icon: ShieldCheck },
  ];

  const pathOptions = [
    {
      id: 'main',
      title: t.optMainTitle,
      sub: t.optMainSub,
    },
    {
      id: 'invest',
      title: t.optInvestTitle,
      sub: t.optInvestSub,
    },
    {
      id: 'family',
      title: t.optFamilyTitle,
      sub: t.optFamilySub,
    },
  ];

  return (
    <div className="view-enter">
      {/* Hero Summary Card */}
      <section className="hero-card">
        <div className="hero-badge">
          <Sparkles size={13} />
          <span>{t.badge}</span>
        </div>

        <h1 className="hero-title">{meta.title[lang]}</h1>

        <div className="hero-meta-grid">
          <div className="hero-meta-row">
            <Building2 size={15} />
            <div>
              <strong>{t.organizerLabel}: </strong>
              <span>{meta.organizer[lang]}</span>
            </div>
          </div>
          <div className="hero-meta-row">
            <Users size={15} />
            <div>
              <strong>{t.audienceLabel}: </strong>
              <span>{meta.audience[lang]}</span>
            </div>
          </div>
        </div>

        <div className="hero-stats">
          <div className="hero-stat-box">
            <div className="hero-stat-label">{t.priceLabel}</div>
            <div className="hero-stat-val">{meta.mainPrice[lang]}</div>
          </div>
          <div className="hero-stat-box">
            <div className="hero-stat-label">{t.durationLabel}</div>
            <div className="hero-stat-val">{meta.coveredPeriod[lang]}</div>
          </div>
        </div>
      </section>

      {/* Immediate Creative Work-Visa Hajj Explainer Deck */}
      <WorkVisaExplainerDeck lang={lang} />

      {/* Step 1: 3-Option Instant Eligibility Selector */}
      <section className="card">
        <div className="section-head">
          <h2 className="section-title">{t.quickFinderTitle}</h2>
          <p className="section-subtitle">{t.quickFinderSubtitle}</p>
        </div>

        <div className="path-selector-grid" role="tablist">
          {pathOptions.map((opt) => {
            const active = selectedPath === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                className={`path-choice-btn ${active ? 'active' : ''}`}
                onClick={() => setSelectedPath(opt.id)}
              >
                <div>
                  <div className="path-choice-title">{opt.title}</div>
                  <div className="path-choice-sub">{opt.sub}</div>
                </div>
                <CheckCircle2
                  size={20}
                  color={active ? 'var(--bg-emerald)' : 'rgba(11, 59, 46, 0.2)'}
                />
              </button>
            );
          })}
        </div>

        {selectedPath === 'main' && (
          <div className="card-compact" style={{ background: 'var(--bg-app)' }}>
            <span className="track-badge">{trackStrings.mainBadge}</span>
            <div className="chip-list">
              {mainQuickPoints.map((item, idx) => (
                <div key={idx} className="bullet-item">
                  <CheckCircle2 size={15} className="bullet-icon" />
                  <span>{item[lang]}</span>
                </div>
              ))}
            </div>

            {showAllMain &&
              groupMeta.slice(1, 3).map(({ key, label, icon: Icon }) => (
                <div key={key} className="group-block">
                  <div className="group-label">
                    <Icon size={15} />
                    <span>{label}</span>
                  </div>
                  <div className="chip-list">
                    {main.groups[key].map((item, idx) => (
                      <div key={idx} className="bullet-item">
                        <CheckCircle2 size={15} className="bullet-icon" />
                        <span>{item[lang]}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

            <button
              type="button"
              onClick={() => setShowAllMain((v) => !v)}
              style={{
                marginTop: 12,
                width: '100%',
                border: '1px solid var(--border-subtle)',
                background: 'var(--bg-card)',
                color: 'var(--bg-emerald)',
                fontWeight: 700,
                fontSize: '0.8rem',
                padding: '9px 12px',
                borderRadius: 12,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
              }}
            >
              <span>{showAllMain ? t.hideAllMainDetails : t.showAllMainDetails}</span>
              {showAllMain ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>
        )}

        {selectedPath === 'invest' && (
          <div className="card-compact" style={{ background: 'var(--bg-app)' }}>
            <span className="track-badge gold">{trackStrings.investBadge}</span>
            <div className="chip-list">
              {senior.investment.points.map((pt, idx) => (
                <div key={idx} className="bullet-item">
                  <CheckCircle2 size={15} className="bullet-icon" />
                  <span>{pt[lang]}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {selectedPath === 'family' && (
          <div className="card-compact" style={{ background: 'var(--bg-app)' }}>
            <span className="track-badge">{trackStrings.familyBadge}</span>
            <div className="chip-list">
              {senior.family.points.map((pt, idx) => (
                <div key={idx} className="bullet-item">
                  <CheckCircle2 size={15} className="bullet-icon" />
                  <span>{pt[lang]}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Step 2: 4-Stage Clear Step-by-Step Hajj Flow */}
      <section>
        <div className="section-head" style={{ marginBottom: 10 }}>
          <h2 className="section-title">{t.flowTitle}</h2>
          <p className="section-subtitle">{t.flowSubtitle}</p>
        </div>

        <div className="flow-stack">
          {PROGRAM_DATA.flowStages.map((stage) => (
            <button
              key={stage.id}
              type="button"
              className="flow-step-card"
              onClick={() => onSelectFlowStage(stage)}
            >
              <div className="flow-step-badge">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className="flow-num">{stage.stepNumber}</span>
                  <span className="flow-title">{stage.title[lang]}</span>
                </div>
                <ArrowUpRight size={16} color="var(--bg-emerald)" />
              </div>

              <div className="flow-preview-list">
                {stage.bullets.slice(0, 3).map((b, idx) => (
                  <div key={idx} className="flow-preview-line">
                    <CheckCircle2 size={14} className="bullet-icon" />
                    <span>{b[lang]}</span>
                  </div>
                ))}
              </div>

              <div className="flow-count" style={{ color: 'var(--bg-emerald)', fontWeight: 700 }}>
                <span>
                  {t.tapToInspect} ({stage.bullets.length})
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <GuidedQuestionsBlock
        pageId="overview"
        lang={lang}
        onSelectQuestion={onSelectQuestion}
        onNavigateTab={onNavigateTab}
      />
    </div>
  );
}
