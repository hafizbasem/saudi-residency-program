import {
  ArrowUpRight,
  Building2,
  Calculator,
  CheckSquare,
  Compass,
  Navigation,
  Sparkles,
  Users,
} from 'lucide-react';
import { TRACK_COMPARISON_ROWS } from '../data/glossaryAndRoute';
import { PROGRAM_DATA, UI_STRINGS } from '../data/programContent';
import { GuidedQuestionsBlock } from './GuidedQuestionsBlock';
import { WalletStatusPass } from './WalletStatusPass';
import { WorkVisaExplainerDeck } from './WorkVisaExplainerDeck';

const BENTO_LABELS = {
  tr: {
    progress: 'İlerleme',
    wizardTitle: '3 Dokunuş Yol',
    wizardSub: 'Bana uyanı bul + PNG',
    checklistTitle: 'Hazırlık Listesi',
    checklistSub: 'Çeklist & favoriler',
    calcTitle: 'Bütçe Hesapla',
    calcSub: 'Aile / grup hesabı',
    mapTitle: 'Rota & Otobüs',
    mapSub: 'Çevrimdışı harita',
    compareTitle: '3 Yol Yan Yana Karşılaştırma',
    compareSub: 'Onaylı dosyadaki şartların tek bakışta özeti',
    compareCols: ['Kriter', 'Temel (1)', 'Yatırım (2-A)', 'Aile (2-B)'],
    stepsTitle: '4 Aşamalı Özet Akış',
  },
  ar: {
    progress: 'التقدّم',
    wizardTitle: 'مسارك بـ 3 نقرات',
    wizardSub: 'اكتشف الأنسب + PNG',
    checklistTitle: 'قائمة الاستعداد',
    checklistSub: 'المهام والمفضلة',
    calcTitle: 'حاسبة التكلفة',
    calcSub: 'حساب العائلة والمجموعة',
    mapTitle: 'خريطة المسار',
    mapSub: 'تعمل بدون إنترنت',
    compareTitle: 'مقارنة المسارات الثلاثة جنبًا إلى جنب',
    compareSub: 'ملخص فوري للشروط المعتمدة دون تكرار',
    compareCols: ['البند', 'الأساسي (1)', 'الاستثماري (2-أ)', 'العائلي (2-ب)'],
    stepsTitle: 'مراحل الرحلة الأربع (اضغط للتفاصيل)',
  },
  en: {
    progress: 'Progress',
    wizardTitle: '3-Tap Path Finder',
    wizardSub: 'Match + PNG card',
    checklistTitle: 'My Checklist',
    checklistSub: 'Prep & bookmarks',
    calcTitle: 'Budget Calc',
    calcSub: 'Family / group math',
    mapTitle: 'Route & Bus Map',
    mapSub: 'Offline SVG map',
    compareTitle: '3 Tracks Side-by-Side',
    compareSub: 'Approved conditions at a single glance',
    compareCols: ['Criteria', 'Main (1)', 'Invest (2-A)', 'Family (2-B)'],
    stepsTitle: '4-Phase Journey Summary',
  },
};

export function OverviewView({
  lang,
  readProgressPct,
  prepDoneCount,
  prepTotalCount,
  bookmarkCount,
  onOpenWizard,
  onOpenChecklist,
  onSelectFlowStage,
  onSelectQuestion,
  onNavigateTab,
}) {
  const t = UI_STRINGS[lang].overview;
  const b = BENTO_LABELS[lang];
  const meta = PROGRAM_DATA.meta;

  const r = 10;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ - (readProgressPct / 100) * circ;

  return (
    <div className="view-enter">
      {/* Compact Hero + Reading Progress Ring */}
      <section className="hero-card">
        <div className="hero-top-flex">
          <div className="hero-badge">
            <Sparkles size={12} />
            <span>{t.badge}</span>
          </div>

          <div className="progress-ring-pill" aria-label={`${b.progress}: ${readProgressPct}%`}>
            <svg width="24" height="24" viewBox="0 0 24 24">
              <circle
                cx="12"
                cy="12"
                r={r}
                fill="none"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="2.5"
              />
              <circle
                cx="12"
                cy="12"
                r={r}
                fill="none"
                stroke="#f2cf7e"
                strokeWidth="2.5"
                strokeDasharray={circ}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
                transform="rotate(-90 12 12)"
              />
            </svg>
            <span>%{readProgressPct}</span>
          </div>
        </div>

        <h1 className="hero-title">{meta.title[lang]}</h1>

        <div className="hero-meta-line">
          <Building2 size={14} color="#f2cf7e" style={{ flexShrink: 0 }} />
          <span>
            {meta.organizer[lang]} • <Users size={12} style={{ verticalAlign: 'middle' }} />{' '}
            {meta.audience[lang]}
          </span>
        </div>

        <div className="bento-grid-2">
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

      {/* 2x2 Interactive Bento Quick Actions */}
      <section className="bento-grid-2">
        <button type="button" className="bento-action-card" onClick={onOpenWizard}>
          <span className="bento-action-icon gold">
            <Compass size={18} />
          </span>
          <div className="bento-action-title">{b.wizardTitle}</div>
          <div className="bento-action-sub">{b.wizardSub}</div>
        </button>

        <button type="button" className="bento-action-card" onClick={onOpenChecklist}>
          <span className="bento-action-icon">
            <CheckSquare size={18} />
          </span>
          <div className="bento-action-title">{b.checklistTitle}</div>
          <div className="bento-action-sub">
            {prepDoneCount}/{prepTotalCount} • ★ {bookmarkCount}
          </div>
        </button>

        <button
          type="button"
          className="bento-action-card"
          onClick={() => onNavigateTab('costs')}
        >
          <span className="bento-action-icon">
            <Calculator size={18} />
          </span>
          <div className="bento-action-title">{b.calcTitle}</div>
          <div className="bento-action-sub">{b.calcSub}</div>
        </button>

        <button
          type="button"
          className="bento-action-card"
          onClick={() => onNavigateTab('timeline')}
        >
          <span className="bento-action-icon gold">
            <Navigation size={18} />
          </span>
          <div className="bento-action-title">{b.mapTitle}</div>
          <div className="bento-action-sub">{b.mapSub}</div>
        </button>
      </section>

      {/* Digital Wallet-Style Status Pass Preview */}
      <WalletStatusPass lang={lang} />

      {/* Swipeable 3-Card Core Explainer Deck */}
      <WorkVisaExplainerDeck lang={lang} />

      {/* Side-by-Side 3-Track Comparison Table */}
      <section className="card">
        <div className="section-head" style={{ marginBottom: 10 }}>
          <h2 className="section-title" style={{ fontSize: '0.98rem' }}>
            {b.compareTitle}
          </h2>
          <p className="section-subtitle">{b.compareSub}</p>
        </div>

        <div className="compare-scroll">
          <table className="compare-table">
            <thead>
              <tr>
                {b.compareCols.map((col, idx) => (
                  <th key={idx}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TRACK_COMPARISON_ROWS.map((row) => (
                <tr key={row.key}>
                  <td>{row.label[lang]}</td>
                  <td>{row.main[lang]}</td>
                  <td>{row.invest[lang]}</td>
                  <td>{row.family[lang]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Compact 4-Phase Journey Flow */}
      <section>
        <div className="section-head" style={{ marginBottom: 8 }}>
          <h2 className="section-title" style={{ fontSize: '0.98rem' }}>
            {b.stepsTitle}
          </h2>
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
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                {t.tapToInspect} ({stage.bullets.length})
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
