import {
  ArrowUpRight,
  Building2,
  CalendarRange,
  CheckCircle2,
  Sparkles,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { PROGRAM_DATA, UI_STRINGS } from '../data/programContent';

export function OverviewView({ lang, onSelectFlowStage, onGoToTracks }) {
  const [ageBracket, setAgeBracket] = useState('under59');
  const t = UI_STRINGS[lang].overview;
  const meta = PROGRAM_DATA.meta;

  const under59Highlights = [
    PROGRAM_DATA.mainTrack.groups.visa[0],
    PROGRAM_DATA.mainTrack.groups.visa[1],
    PROGRAM_DATA.mainTrack.groups.visa[2],
    PROGRAM_DATA.mainTrack.groups.visa[3],
    PROGRAM_DATA.mainTrack.groups.travel[0],
    PROGRAM_DATA.mainTrack.groups.travel[1],
    PROGRAM_DATA.mainTrack.groups.hajj[0],
    PROGRAM_DATA.mainTrack.groups.control[0],
    PROGRAM_DATA.mainTrack.groups.control[1],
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

      {/* Interactive Age / Track Finder */}
      <section className="card">
        <div className="section-head">
          <h2 className="section-title">{t.quickFinderTitle}</h2>
          <p className="section-subtitle">{t.quickFinderSubtitle}</p>
        </div>

        <div className="segment-control" role="tablist">
          <button
            type="button"
            className={`segment-btn ${ageBracket === 'under59' ? 'active' : ''}`}
            onClick={() => setAgeBracket('under59')}
          >
            {t.under59}
          </button>
          <button
            type="button"
            className={`segment-btn ${ageBracket === 'over59' ? 'active' : ''}`}
            onClick={() => setAgeBracket('over59')}
          >
            {t.over59}
          </button>
        </div>

        {ageBracket === 'under59' ? (
          <div className="chip-list">
            {under59Highlights.map((item, idx) => (
              <div key={idx} className="bullet-item">
                <CheckCircle2 size={16} className="bullet-icon" />
                <span>{item[lang]}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="chip-list">
            <div className="card-compact" style={{ background: 'var(--bg-app)' }}>
              <span className="track-badge gold">
                {UI_STRINGS[lang].tracks.investBadge}
              </span>
              <div className="chip-list">
                {PROGRAM_DATA.seniorTracks.investment.points.map((pt, idx) => (
                  <div key={idx} className="bullet-item">
                    <CheckCircle2 size={15} className="bullet-icon" />
                    <span>{pt[lang]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-compact" style={{ background: 'var(--bg-app)' }}>
              <span className="track-badge">
                {UI_STRINGS[lang].tracks.familyBadge}
              </span>
              <div className="chip-list">
                {PROGRAM_DATA.seniorTracks.family.points.map((pt, idx) => (
                  <div key={idx} className="bullet-item">
                    <CheckCircle2 size={15} className="bullet-icon" />
                    <span>{pt[lang]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div style={{ marginTop: 14 }}>
          <button type="button" className="primary-btn" onClick={onGoToTracks}>
            <span>{UI_STRINGS[lang].tracks.title}</span>
            <ArrowUpRight size={16} />
          </button>
        </div>
      </section>

      {/* 4-Stage Integrated Flow */}
      <section>
        <div className="section-head" style={{ marginBottom: 10 }}>
          <h2 className="section-title">{t.flowTitle}</h2>
          <p className="section-subtitle">{t.flowSubtitle}</p>
        </div>

        <div className="flow-grid">
          {PROGRAM_DATA.flowStages.map((stage) => (
            <button
              key={stage.id}
              type="button"
              className="flow-card"
              onClick={() => onSelectFlowStage(stage)}
            >
              <div className="flow-step-badge">
                <span className="flow-num">{stage.stepNumber}</span>
                <ArrowUpRight size={15} color="var(--text-muted)" />
              </div>
              <div className="flow-title">{stage.title[lang]}</div>
              <div className="flow-count">
                <CalendarRange size={12} />
                <span>{t.tapToInspect}</span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
