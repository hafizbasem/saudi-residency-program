import {
  CalendarClock,
  CheckCircle2,
  Compass,
  MapPin,
  Moon,
  Search,
  Smartphone,
  Sun,
  Wallet,
  WifiOff,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { BottomSheet } from './components/BottomSheet';
import { BudgetSimulatorModal } from './components/BudgetSimulatorModal';
import { ChecklistSheet } from './components/ChecklistSheet';
import { CostsView } from './components/CostsView';
import { GlobalSearchSheet } from './components/GlobalSearchSheet';
import { GlossarySheet } from './components/GlossarySheet';
import { OverviewView } from './components/OverviewView';
import { PathWizardSheet } from './components/PathWizardSheet';
import { QuestionAnswerSheet } from './components/QuestionAnswerSheet';
import { StayView } from './components/StayView';
import { TimelineView } from './components/TimelineView';
import { PREP_CHECKLIST } from './data/glossaryAndRoute';
import { LANGUAGES, PROGRAM_DATA, UI_STRINGS } from './data/programContent';
import {
  applyFontScaleToDocument,
  applyThemeToDocument,
  getInitialFontScale,
  getInitialTheme,
  runViewTransition,
  safeReadJson,
  safeWriteJson,
} from './lib/searchAndPrefs';

const VALID_LANGS = new Set(['tr', 'ar', 'en']);
const VALID_TABS = new Set(['overview', 'timeline', 'stay', 'costs']);

const EXTRA_UI = {
  tr: {
    searchPill: 'Tüm rehberde ara...',
    offline: 'Çevrimdışı Mod — İçerik cihazdan gösteriliyor',
    fontBtn: { normal: 'A', large: 'A+', xl: 'A++' },
    toggleTheme: 'Gece / Gündüz Teması',
    toggleFont: 'Yazı Boyutu',
  },
  ar: {
    searchPill: 'ابحث في كامل الدليل...',
    offline: 'وضع بدون إنترنت — يتم العرض من الذاكرة المحلية',
    fontBtn: { normal: 'ع', large: 'ع+', xl: 'ع++' },
    toggleTheme: 'الوضع الليلي / النهاري',
    toggleFont: 'حجم الخط',
  },
  en: {
    searchPill: 'Search full guide...',
    offline: 'Offline Mode — Showing cached content',
    fontBtn: { normal: 'A', large: 'A+', xl: 'A++' },
    toggleTheme: 'Toggle Dark / Light Mode',
    toggleFont: 'Text Size',
  },
};

function getInitialLang() {
  try {
    const saved = localStorage.getItem('hajj_app_lang');
    if (saved && VALID_LANGS.has(saved)) return saved;
  } catch {
    // ignore
  }
  const navLang = (navigator.language || '').slice(0, 2).toLowerCase();
  if (VALID_LANGS.has(navLang)) return navLang;
  return 'tr';
}

function getInitialTab() {
  const hash = (window.location.hash || '').replace('#', '').trim();
  if (VALID_TABS.has(hash)) return hash;
  return 'overview';
}

export default function App() {
  const [lang, setLang] = useState(getInitialLang);
  const [theme, setTheme] = useState(getInitialTheme);
  const [fontScale, setFontScale] = useState(getInitialFontScale);
  const [activeTab, setActiveTab] = useState(getInitialTab);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  const [selectedStage, setSelectedStage] = useState(null);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [selectedGlossaryTerm, setSelectedGlossaryTerm] = useState(null);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showWizard, setShowWizard] = useState(false);
  const [showChecklist, setShowChecklist] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);

  const [bookmarks, setBookmarks] = useState(() =>
    safeReadJson('hajj_bookmarks_v1', [])
  );
  const [readSteps, setReadSteps] = useState(() =>
    safeReadJson('hajj_read_steps_v1', [])
  );
  const [checkedPrep, setCheckedPrep] = useState(() =>
    safeReadJson('hajj_prep_checked_v1', [])
  );

  useEffect(() => {
    const langMeta = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];
    document.documentElement.lang = langMeta.code;
    document.documentElement.dir = langMeta.dir;
    document.title = PROGRAM_DATA.meta.title[lang];
    try {
      localStorage.setItem('hajj_app_lang', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  useEffect(() => {
    applyFontScaleToDocument(fontScale);
  }, [fontScale]);

  useEffect(() => {
    const onPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    const onHash = () => {
      const h = (window.location.hash || '').replace('#', '').trim();
      if (VALID_TABS.has(h)) setActiveTab(h);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    window.addEventListener('hashchange', onHash);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('hashchange', onHash);
    };
  }, []);

  const handleTabChange = useCallback((tabId) => {
    runViewTransition(() => {
      setActiveTab(tabId);
      window.location.hash = tabId;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLangSwitch = (nextLang) => {
    runViewTransition(() => setLang(nextLang));
  };

  const handleCycleFontScale = () => {
    setFontScale((prev) =>
      prev === 'normal' ? 'large' : prev === 'large' ? 'xl' : 'normal'
    );
  };

  const handleToggleBookmark = (qId) => {
    setBookmarks((prev) => {
      const next = prev.includes(qId)
        ? prev.filter((x) => x !== qId)
        : [...prev, qId];
      safeWriteJson('hajj_bookmarks_v1', next);
      return next;
    });
  };

  const handleToggleReadStep = (stepNum) => {
    setReadSteps((prev) => {
      const next = prev.includes(stepNum)
        ? prev.filter((x) => x !== stepNum)
        : [...prev, stepNum];
      safeWriteJson('hajj_read_steps_v1', next);
      return next;
    });
  };

  const handleTogglePrep = (prepId) => {
    setCheckedPrep((prev) => {
      const next = prev.includes(prepId)
        ? prev.filter((x) => x !== prepId)
        : [...prev, prepId];
      safeWriteJson('hajj_prep_checked_v1', next);
      return next;
    });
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
  const ex = EXTRA_UI[lang];

  const readProgressPct = Math.round(
    ((readSteps.length + checkedPrep.length) /
      (PROGRAM_DATA.timeline.length + PREP_CHECKLIST.length)) *
      100
  );

  const tabs = [
    { id: 'overview', label: t.tabs.overview, icon: Compass },
    { id: 'timeline', label: t.tabs.timeline, icon: CalendarClock },
    { id: 'stay', label: t.tabs.stay, icon: MapPin },
    { id: 'costs', label: t.tabs.costs, icon: Wallet },
  ];

  return (
    <div className="app-viewport">
      <div className="mobile-shell">
        {/* Soft-Glass Sticky Header + Scroll-Driven Reading Rail */}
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
                className="icon-pill-btn"
                onClick={handleCycleFontScale}
                title={ex.toggleFont}
                aria-label={ex.toggleFont}
              >
                {ex.fontBtn[fontScale]}
              </button>

              <button
                type="button"
                className="icon-pill-btn"
                onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
                title={ex.toggleTheme}
                aria-label={ex.toggleTheme}
              >
                {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
              </button>

              <button
                type="button"
                className="icon-pill-btn"
                onClick={handleInstallClick}
                title={t.installApp}
                aria-label={t.installApp}
              >
                <Smartphone size={15} />
              </button>
            </div>
          </div>

          <div className="header-utility-row">
            <button
              type="button"
              className="search-trigger-pill"
              onClick={() => setShowSearch(true)}
            >
              <Search size={14} />
              <span>{ex.searchPill}</span>
            </button>

            <div className="lang-switch" role="group" aria-label="Language">
              {LANGUAGES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  className={`lang-btn ${lang === item.code ? 'active' : ''}`}
                  onClick={() => handleLangSwitch(item.code)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="reading-progress-rail" aria-hidden="true">
            <div className="reading-progress-bar" />
          </div>
        </header>

        {isOffline && (
          <div className="offline-banner" role="status">
            <WifiOff size={13} />
            <span>{ex.offline}</span>
          </div>
        )}

        {/* Active Mobile View */}
        <main className="app-main">
          {activeTab === 'overview' && (
            <OverviewView
              lang={lang}
              readProgressPct={readProgressPct}
              prepDoneCount={checkedPrep.length}
              prepTotalCount={PREP_CHECKLIST.length}
              bookmarkCount={bookmarks.length}
              onOpenWizard={() => setShowWizard(true)}
              onOpenChecklist={() => setShowChecklist(true)}
              onSelectFlowStage={setSelectedStage}
              onSelectQuestion={setSelectedQuestion}
              onNavigateTab={handleTabChange}
            />
          )}
          {activeTab === 'timeline' && (
            <TimelineView
              lang={lang}
              readSteps={readSteps}
              onToggleReadStep={handleToggleReadStep}
              onSelectQuestion={setSelectedQuestion}
              onNavigateTab={handleTabChange}
            />
          )}
          {activeTab === 'stay' && (
            <StayView
              lang={lang}
              onSelectGlossaryTerm={setSelectedGlossaryTerm}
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

        {/* Native 4-Tab Bottom Navigation */}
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
        <BottomSheet
          open={Boolean(selectedStage)}
          onClose={() => setSelectedStage(null)}
          title={selectedStage ? selectedStage.title[lang] : ''}
          badge={
            selectedStage ? (
              <span className="flow-num" style={{ display: 'inline-block', marginBottom: 6 }}>
                {selectedStage.stepNumber}
              </span>
            ) : null
          }
          closeLabel={t.close}
        >
          {selectedStage && (
            <div className="chip-list">
              {selectedStage.bullets.map((bullet, idx) => (
                <div key={idx} className="card-compact" style={{ padding: '10px 12px' }}>
                  <div className="bullet-item">
                    <CheckCircle2 size={15} className="bullet-icon" />
                    <span>{bullet[lang]}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </BottomSheet>

        {/* Continuous Q&A Bottom Sheet */}
        <QuestionAnswerSheet
          question={selectedQuestion}
          currentTab={activeTab}
          lang={lang}
          isBookmarked={selectedQuestion ? bookmarks.includes(selectedQuestion.id) : false}
          onToggleBookmark={handleToggleBookmark}
          onClose={() => setSelectedQuestion(null)}
          onSelectQuestion={setSelectedQuestion}
          onNavigateTab={handleTabChange}
        />

        {/* Global Search Drawer */}
        <GlobalSearchSheet
          open={showSearch}
          onClose={() => setShowSearch(false)}
          lang={lang}
          onNavigateTab={handleTabChange}
          onSelectQuestion={setSelectedQuestion}
          onSelectGlossaryTerm={setSelectedGlossaryTerm}
        />

        {/* 3-Tap Personal Path Wizard + PNG Share Card */}
        <PathWizardSheet
          open={showWizard}
          onClose={() => setShowWizard(false)}
          lang={lang}
        />

        {/* Checklist & Bookmarks Drawer */}
        <ChecklistSheet
          open={showChecklist}
          onClose={() => setShowChecklist(false)}
          lang={lang}
          checkedPrep={checkedPrep}
          onTogglePrep={handleTogglePrep}
          bookmarks={bookmarks}
          onSelectQuestion={setSelectedQuestion}
        />

        {/* Glossary Term Sheet */}
        <GlossarySheet
          term={selectedGlossaryTerm}
          lang={lang}
          onClose={() => setSelectedGlossaryTerm(null)}
        />

        {/* iOS & Android Install Guide Sheet */}
        <BottomSheet
          open={showInstallModal}
          onClose={() => setShowInstallModal(false)}
          title={t.installModal.title}
          closeLabel={t.installModal.close}
        >
          <div className="chip-list">
            <div className="card-compact">
              <div className="stay-card-label">{t.installModal.iosTitle}</div>
              <div className="chip-list">
                <div className="bullet-item"><span className="adv-num">1</span><span>{t.installModal.iosStep1}</span></div>
                <div className="bullet-item"><span className="adv-num">2</span><span>{t.installModal.iosStep2}</span></div>
                <div className="bullet-item"><span className="adv-num">3</span><span>{t.installModal.iosStep3}</span></div>
              </div>
            </div>
            <div className="card-compact">
              <div className="stay-card-label">{t.installModal.androidTitle}</div>
              <div className="chip-list">
                <div className="bullet-item"><span className="adv-num">1</span><span>{t.installModal.androidStep1}</span></div>
                <div className="bullet-item"><span className="adv-num">2</span><span>{t.installModal.androidStep2}</span></div>
              </div>
            </div>
          </div>
        </BottomSheet>

        {/* Trilingual Multi-Currency Cost Simulator */}
        <BudgetSimulatorModal lang={lang} />
      </div>
    </div>
  );
}
