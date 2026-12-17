import {
  CalendarClock,
  CheckCircle2,
  Compass,
  MapPin,
  Smartphone,
  Wallet,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { CostsView } from './components/CostsView';
import { OverviewView } from './components/OverviewView';
import { QuestionAnswerSheet } from './components/QuestionAnswerSheet';
import { StayView } from './components/StayView';
import { TimelineView } from './components/TimelineView';
import { LANGUAGES, PROGRAM_DATA, UI_STRINGS } from './data/programContent';

const VALID_LANGS = new Set(['tr', 'ar', 'en']);

function getInitialLang() {
  try {
    const saved = localStorage.getItem('hajj_app_lang');
    if (saved && VALID_LANGS.has(saved)) return saved;
  } catch {
    // ignore storage access issues
  }
  const navLang = (navigator.language || '').slice(0, 2).toLowerCase();
  if (VALID_LANGS.has(navLang)) return navLang;
  return 'tr';
}

export default function App() {
  const [lang, setLang] = useState(getInitialLang);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedStage, setSelectedStage] = useState(null);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);

  useEffect(() => {
    const langMeta = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];
    document.documentElement.lang = langMeta.code;
    document.documentElement.dir = langMeta.dir;
    document.title = PROGRAM_DATA.meta.title[lang];
    try {
      localStorage.setItem('hajj_app_lang', lang);
    } catch {
      // ignore storage access issues
    }
  }, [lang]);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      setDeferredPrompt(null);
      return;
    }
    setShowInstallModal(true);
  };

  const t = UI_STRINGS[lang];
  const tabs = [
    { id: 'overview', label: t.tabs.overview, icon: Compass },
    { id: 'timeline', label: t.tabs.timeline, icon: CalendarClock },
    { id: 'stay', label: t.tabs.stay, icon: MapPin },
    { id: 'costs', label: t.tabs.costs, icon: Wallet },
  ];

  return (
    <div className="app-viewport">
      <div className="mobile-shell">
        {/* Sticky Glass App Header */}
        <header className="app-header">
          <div className="header-top-row">
            <div className="brand-group">
              <div className="brand-icon" aria-hidden="true">
                <Compass size={20} />
              </div>
              <div className="brand-texts">
                <div className="brand-title">
                  {PROGRAM_DATA.meta.approvedName[lang]}
                </div>
                <div className="brand-sub">{t.appTagline}</div>
              </div>
            </div>

            <div className="header-actions">
              <button
                type="button"
                className="install-pill"
                onClick={handleInstallClick}
                title={t.installApp}
                aria-label={t.installApp}
              >
                <Smartphone size={16} />
              </button>

              <div className="lang-switch" role="group" aria-label="Language">
                {LANGUAGES.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    className={`lang-btn ${lang === item.code ? 'active' : ''}`}
                    onClick={() => setLang(item.code)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </header>

        {/* Active Mobile View */}
        <main className="app-main">
          {activeTab === 'overview' && (
            <OverviewView
              lang={lang}
              onSelectFlowStage={setSelectedStage}
              onSelectQuestion={setSelectedQuestion}
              onNavigateTab={handleTabChange}
            />
          )}
          {activeTab === 'timeline' && (
            <TimelineView
              lang={lang}
              onSelectQuestion={setSelectedQuestion}
              onNavigateTab={handleTabChange}
            />
          )}
          {activeTab === 'stay' && (
            <StayView
              lang={lang}
              onSelectQuestion={setSelectedQuestion}
              onNavigateTab={handleTabChange}
            />
          )}
          {activeTab === 'costs' && (
            <CostsView
              lang={lang}
              onSelectQuestion={setSelectedQuestion}
              onNavigateTab={handleTabChange}
            />
          )}
        </main>

        {/* Native-Style 4-Tab Bottom Navigation */}
        <nav className="bottom-nav" aria-label="Primary navigation">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                className={`nav-item ${isActive ? 'active' : ''}`}
                onClick={() => handleTabChange(tab.id)}
              >
                <span className="nav-icon-wrap">
                  <Icon size={20} strokeWidth={isActive ? 2.3 : 1.9} />
                </span>
                <span className="nav-label">{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Flow Stage Bottom Sheet */}
        {selectedStage && (
          <div
            className="sheet-backdrop"
            onClick={() => setSelectedStage(null)}
            role="dialog"
            aria-modal="true"
          >
            <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
              <div className="sheet-handle" />
              <div className="sheet-header">
                <div>
                  <span className="flow-num" style={{ marginBottom: 6, display: 'inline-block' }}>
                    {selectedStage.stepNumber}
                  </span>
                  <h2 className="sheet-title">{selectedStage.title[lang]}</h2>
                </div>
                <button
                  type="button"
                  className="close-btn"
                  onClick={() => setSelectedStage(null)}
                  aria-label={t.close}
                >
                  <X size={16} />
                </button>
              </div>

              <div className="chip-list">
                {selectedStage.bullets.map((bullet, idx) => (
                  <div key={idx} className="card-compact" style={{ padding: '11px 12px' }}>
                    <div className="bullet-item">
                      <CheckCircle2 size={16} className="bullet-icon" />
                      <span>{bullet[lang]}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Interactive Continuous Q&A Answer Sheet */}
        <QuestionAnswerSheet
          question={selectedQuestion}
          currentTab={activeTab}
          lang={lang}
          onClose={() => setSelectedQuestion(null)}
          onSelectQuestion={setSelectedQuestion}
          onNavigateTab={handleTabChange}
        />

        {/* iOS & Android PWA Install Bottom Sheet */}
        {showInstallModal && (
          <div
            className="sheet-backdrop"
            onClick={() => setShowInstallModal(false)}
            role="dialog"
            aria-modal="true"
          >
            <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
              <div className="sheet-handle" />
              <div className="sheet-header">
                <h2 className="sheet-title">{t.installModal.title}</h2>
                <button
                  type="button"
                  className="close-btn"
                  onClick={() => setShowInstallModal(false)}
                  aria-label={t.installModal.close}
                >
                  <X size={16} />
                </button>
              </div>

              <div className="chip-list">
                <div className="card-compact">
                  <div className="stay-card-label">{t.installModal.iosTitle}</div>
                  <div className="chip-list">
                    <div className="bullet-item">
                      <span className="adv-num">1</span>
                      <span>{t.installModal.iosStep1}</span>
                    </div>
                    <div className="bullet-item">
                      <span className="adv-num">2</span>
                      <span>{t.installModal.iosStep2}</span>
                    </div>
                    <div className="bullet-item">
                      <span className="adv-num">3</span>
                      <span>{t.installModal.iosStep3}</span>
                    </div>
                  </div>
                </div>

                <div className="card-compact">
                  <div className="stay-card-label">{t.installModal.androidTitle}</div>
                  <div className="chip-list">
                    <div className="bullet-item">
                      <span className="adv-num">1</span>
                      <span>{t.installModal.androidStep1}</span>
                    </div>
                    <div className="bullet-item">
                      <span className="adv-num">2</span>
                      <span>{t.installModal.androidStep2}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
