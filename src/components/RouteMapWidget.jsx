import { MapPin, Navigation } from 'lucide-react';
import { useState } from 'react';
import { ROUTE_STOPS } from '../data/glossaryAndRoute';

const MAP_LABELS = {
  tr: {
    title: 'İnteraktif Rota & Devlet Otobüsü Haritası',
    subtitle: 'Her durağa dokunun — çevrimdışı çalışır',
  },
  ar: {
    title: 'خريطة المسار التفاعلية وحافلات النقل',
    subtitle: 'اضغط على أي محطة — تعمل بدون إنترنت',
  },
  en: {
    title: 'Interactive Route & Shuttle Bus Map',
    subtitle: 'Tap any stop — works fully offline',
  },
};

export function RouteMapWidget({ lang }) {
  const [activeId, setActiveId] = useState(ROUTE_STOPS[2].id); // Sidqi St. default
  const activeStop =
    ROUTE_STOPS.find((s) => s.id === activeId) || ROUTE_STOPS[0];
  const copy = MAP_LABELS[lang];

  return (
    <section className="route-map-wrap">
      <div className="section-head" style={{ marginBottom: 10 }}>
        <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.96rem' }}>
          <Navigation size={16} color="var(--bg-emerald)" />
          <span>{copy.title}</span>
        </h2>
        <p className="section-subtitle">{copy.subtitle}</p>
      </div>

      <svg
        viewBox="0 0 350 174"
        className="route-svg"
        role="img"
        aria-label={copy.title}
        dir="ltr"
      >
        {/* Connecting Path */}
        <path
          d="M 40 44 L 310 44 C 330 44, 330 128, 310 128 L 34 128"
          fill="none"
          stroke="var(--border-strong)"
          strokeWidth="3.5"
          strokeDasharray="6 5"
          strokeLinecap="round"
        />

        {ROUTE_STOPS.map((stop) => {
          const isSelected = stop.id === activeId;
          const fill =
            stop.tone === 'gold'
              ? 'var(--accent-gold)'
              : stop.tone === 'emerald'
              ? 'var(--bg-emerald)'
              : 'var(--text-secondary)';
          return (
            <g
              key={stop.id}
              className="route-node-btn"
              onClick={() => setActiveId(stop.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveId(stop.id);
                }
              }}
              aria-label={stop.label[lang]}
            >
              {isSelected && (
                <circle
                  cx={stop.x}
                  cy={stop.y}
                  r="19"
                  fill="none"
                  stroke={fill}
                  strokeWidth="2.5"
                  opacity="0.45"
                />
              )}
              <circle
                cx={stop.x}
                cy={stop.y}
                r={isSelected ? '13.5' : '11'}
                fill={fill}
                stroke="var(--bg-card)"
                strokeWidth="2.5"
              />
              <text
                x={stop.x}
                y={stop.y + 3.5}
                textAnchor="middle"
                fontSize="8.5"
                fontWeight="800"
                fill="#ffffff"
              >
                {stop.code}
              </text>
              <text
                x={stop.x}
                y={stop.y < 80 ? stop.y - 20 : stop.y + 27}
                textAnchor="middle"
                fontSize="8.2"
                fontWeight={isSelected ? '800' : '600'}
                fill="var(--text-primary)"
              >
                {stop.label[lang]}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Active Stop Detail Box */}
      <div
        style={{
          marginTop: 10,
          background: 'var(--bg-app)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 14,
          padding: 12,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            marginBottom: 5,
            flexWrap: 'wrap',
          }}
        >
          <span className="stay-card-label" style={{ marginBottom: 0 }}>
            <MapPin size={14} />
            <span>{activeStop.label[lang]}</span>
          </span>
          <span className="track-badge gold" style={{ marginBottom: 0 }}>
            {activeStop.sub[lang]}
          </span>
        </div>
        <p className="stay-card-text">{activeStop.detail[lang]}</p>
      </div>
    </section>
  );
}
