import {
  CheckCircle2,
  FileCheck2,
  Plane,
  ShieldCheck,
  Tent,
  Users,
} from 'lucide-react';
import { PROGRAM_DATA, UI_STRINGS } from '../data/programContent';

export function TracksView({ lang }) {
  const t = UI_STRINGS[lang].tracks;
  const main = PROGRAM_DATA.mainTrack;
  const senior = PROGRAM_DATA.seniorTracks;

  const groupMeta = [
    { key: 'visa', label: t.categories.visa, icon: FileCheck2 },
    { key: 'travel', label: t.categories.travel, icon: Plane },
    { key: 'hajj', label: t.categories.hajj, icon: Tent },
    { key: 'control', label: t.categories.control, icon: ShieldCheck },
  ];

  return (
    <div className="view-enter">
      <div className="section-head">
        <h1 className="section-title">{t.title}</h1>
        <p className="section-subtitle">{t.subtitle}</p>
      </div>

      {/* Track 1: Main Track */}
      <section className="card">
        <span className="track-badge">{t.mainBadge}</span>
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            gap: 8,
            flexWrap: 'wrap',
          }}
        >
          <h2 className="section-title" style={{ fontSize: '1.08rem' }}>
            {main.title[lang]}
          </h2>
          <span
            style={{
              fontWeight: 800,
              fontSize: '1.05rem',
              color: 'var(--bg-emerald)',
            }}
          >
            {main.price}
          </span>
        </div>
        <p className="section-subtitle" style={{ marginTop: 4 }}>
          {main.eligibility[lang]}
        </p>

        {groupMeta.map(({ key, label, icon: Icon }) => (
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
      </section>

      {/* Track 2: Senior Tracks */}
      <section className="card">
        <span className="track-badge gold">{t.seniorBadge}</span>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            marginBottom: 4,
          }}
        >
          <Users size={18} color="#8b6616" />
          <h2 className="section-title" style={{ fontSize: '1.08rem' }}>
            {senior.title[lang]}
          </h2>
        </div>
        <p className="section-subtitle" style={{ marginBottom: 14 }}>
          {senior.eligibility[lang]}
        </p>

        {/* (A) Investment Track */}
        <div
          className="card-compact"
          style={{ background: 'var(--bg-app)', marginBottom: 10 }}
        >
          <span className="track-badge gold">{t.investBadge}</span>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 8,
              marginBottom: 8,
            }}
          >
            <strong style={{ fontSize: '0.92rem' }}>
              {senior.investment.title[lang]}
            </strong>
            <span style={{ fontSize: '0.84rem', fontWeight: 800, color: '#8b6616' }}>
              {senior.investment.price[lang]}
            </span>
          </div>
          <div className="chip-list">
            {senior.investment.points.map((pt, idx) => (
              <div key={idx} className="bullet-item">
                <CheckCircle2 size={15} className="bullet-icon" />
                <span>{pt[lang]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* (B) Family Track */}
        <div className="card-compact" style={{ background: 'var(--bg-app)' }}>
          <span className="track-badge">{t.familyBadge}</span>
          <div style={{ marginBottom: 8 }}>
            <strong style={{ fontSize: '0.92rem' }}>
              {senior.family.title[lang]}
            </strong>
          </div>
          <div className="chip-list">
            {senior.family.points.map((pt, idx) => (
              <div key={idx} className="bullet-item">
                <CheckCircle2 size={15} className="bullet-icon" />
                <span>{pt[lang]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
