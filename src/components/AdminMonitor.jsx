import {
  Activity,
  Bell,
  BellOff,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  FileSpreadsheet,
  History,
  Layers,
  Moon,
  Printer,
  Radio,
  Search,
  Smartphone,
  Sun,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { BOSS_QUESTIONS } from '../data/bossQuestions';
import {
  subscribeActivityLogs,
  subscribeDecisions,
} from '../lib/firebaseSync';
import {
  applyThemeToDocument,
  copyTextSafely,
  getInitialTheme,
  normalizeSearchText,
} from '../lib/searchAndPrefs';

const EVENT_LABELS = {
  page_open: { label: 'Sayfa Açıldı', tone: 'neutral' },
  category_filter: { label: 'Filtre Tıklandı', tone: 'neutral' },
  option_select: { label: 'Seçenek Tıklandı', tone: 'emerald' },
  custom_text_save: { label: 'Yazılı Karar Kaydedildi', tone: 'gold' },
  export_open: { label: 'Özet Açıldı', tone: 'neutral' },
  export_copy: { label: 'Rapor Kopyalandı', tone: 'neutral' },
  export_download: { label: 'JSON İndirildi', tone: 'neutral' },
  export_whatsapp: { label: 'WhatsApp Paylaşıldı', tone: 'emerald' },
  reset_all: { label: 'Kararlar Sıfırlandı', tone: 'danger' },
};

const OPTION_LABEL_MAP = {
  opt1: 'Öneri 1 (مقترح 1)',
  opt2: 'Öneri 2 (مقترح 2)',
  opt3: 'Ertelendi (تأجيل)',
  opt4: 'Yazılı Talimat (خاص)',
};

function formatTimestamp(ms, firestoreTs) {
  let targetMs = ms;
  if (!targetMs && firestoreTs && typeof firestoreTs.toMillis === 'function') {
    targetMs = firestoreTs.toMillis();
  }
  if (!targetMs) return '—';
  return new Date(targetMs).toLocaleString('tr-TR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function playSubtleChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 660;
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.26);
  } catch {
    // ignore autoplay restriction
  }
}

export function AdminMonitor() {
  const [decisions, setDecisions] = useState({});
  const [logs, setLogs] = useState([]);
  const [connState, setConnState] = useState('connecting');
  const [theme, setTheme] = useState(getInitialTheme);
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  const [newEventToast, setNewEventToast] = useState('');

  const [activeTab, setActiveTab] = useState('history'); // history | sessions | decisions
  const [eventFilter, setEventFilter] = useState('all');
  const [decisionFilter, setDecisionFilter] = useState('all'); // all | custom | later | critical_pending
  const [questionFilter, setQuestionFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedMode, setCopiedMode] = useState('');

  const initialLogsLoadedRef = useRef(false);
  const prevLogCountRef = useRef(0);
  const alertsRef = useRef(alertsEnabled);

  useEffect(() => {
    alertsRef.current = alertsEnabled;
  }, [alertsEnabled]);

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = 'tr';
    document.documentElement.dir = 'ltr';
    document.title = 'Canlı İzleme & Komuta Merkezi | Yönetici Paneli';

    const unsubDecisions = subscribeDecisions(
      (map) => {
        setDecisions(map);
        setConnState('live');
      },
      () => setConnState('error')
    );

    const unsubLogs = subscribeActivityLogs(
      (list) => {
        setLogs(list);
        setConnState('live');
        if (initialLogsLoadedRef.current && list.length > prevLogCountRef.current) {
          const newest = list[0];
          const meta = EVENT_LABELS[newest?.eventType] || { label: 'Yeni Hareket' };
          setNewEventToast(`${meta.label} — ${newest?.deviceLabel || ''}`);
          setTimeout(() => setNewEventToast(''), 3200);
          if (alertsRef.current) playSubtleChime();
        }
        initialLogsLoadedRef.current = true;
        prevLogCountRef.current = list.length;
      },
      () => setConnState('error'),
      300
    );

    return () => {
      unsubDecisions();
      unsubLogs();
    };
  }, []);

  const stats = useMemo(() => {
    let answered = 0;
    let criticalPending = 0;
    let customCount = 0;
    let laterCount = 0;

    BOSS_QUESTIONS.forEach((q) => {
      const d = decisions[q.id];
      const done =
        Boolean(d?.optionId) &&
        (d.optionId !== 'opt4' || Boolean((d.customText || '').trim()));
      if (done) {
        answered += 1;
        if (d.optionId === 'opt4') customCount += 1;
        if (d.optionId === 'opt3') laterCount += 1;
      } else if (q.importance === 'critical') {
        criticalPending += 1;
      }
    });

    const uniqueSessions = new Set(logs.map((l) => l.sessionId).filter(Boolean)).size;
    const pct = Math.round((answered / BOSS_QUESTIONS.length) * 100);
    return { answered, criticalPending, customCount, laterCount, uniqueSessions, pct };
  }, [decisions, logs]);

  const sessionGroups = useMemo(() => {
    const groups = new Map();
    logs.forEach((l) => {
      const sid = l.sessionId || 'bilinmeyen';
      if (!groups.has(sid)) {
        groups.set(sid, {
          sessionId: sid,
          deviceLabel: l.deviceLabel || 'Bilinmeyen Cihaz',
          viewport: l.viewport || '',
          events: [],
          minMs: l.clientTimeMs || 0,
          maxMs: l.clientTimeMs || 0,
        });
      }
      const g = groups.get(sid);
      g.events.push(l);
      const t = l.clientTimeMs || 0;
      if (t && (!g.minMs || t < g.minMs)) g.minMs = t;
      if (t > g.maxMs) g.maxMs = t;
    });
    return [...groups.values()].sort((a, b) => b.maxMs - a.maxMs);
  }, [logs]);

  const filteredLogs = useMemo(() => {
    const nq = normalizeSearchText(searchQuery, 'tr');
    return logs.filter((item) => {
      if (eventFilter === 'choices') {
        if (item.eventType !== 'option_select' && item.eventType !== 'custom_text_save') {
          return false;
        }
      } else if (eventFilter === 'navigation') {
        if (item.eventType !== 'page_open' && item.eventType !== 'category_filter') {
          return false;
        }
      } else if (eventFilter === 'exports') {
        if (
          !['export_open', 'export_copy', 'export_download', 'export_whatsapp', 'reset_all'].includes(
            item.eventType
          )
        ) {
          return false;
        }
      }
      if (questionFilter !== 'all' && item.questionId !== questionFilter) return false;
      if (!nq) return true;
      const hay = normalizeSearchText(
        [
          item.questionTitle,
          item.optionTitle,
          item.customText,
          item.detail,
          item.deviceLabel,
          item.newOptionId,
          item.previousOptionId,
        ].join(' '),
        'tr'
      );
      return hay.includes(nq);
    });
  }, [logs, eventFilter, questionFilter, searchQuery]);

  const filteredDecisions = useMemo(() => {
    return BOSS_QUESTIONS.filter((q) => {
      const d = decisions[q.id];
      const done =
        Boolean(d?.optionId) &&
        (d.optionId !== 'opt4' || Boolean((d.customText || '').trim()));
      if (decisionFilter === 'custom') return d?.optionId === 'opt4';
      if (decisionFilter === 'later') return d?.optionId === 'opt3';
      if (decisionFilter === 'critical_pending') return q.importance === 'critical' && !done;
      return true;
    });
  }, [decisions, decisionFilter]);

  const summaryText = useMemo(() => {
    const latestMs = Object.values(decisions).reduce(
      (max, d) => Math.max(max, d?.updatedAtMs || 0),
      0
    );
    const lines = [
      `Canlı Karar Özeti (${stats.answered}/${BOSS_QUESTIONS.length})`,
      `Son Güncelleme: ${latestMs ? formatTimestamp(latestMs) : 'Henüz işlem yok'}`,
      '----------------------------',
    ];
    BOSS_QUESTIONS.forEach((q) => {
      const d = decisions[q.id];
      lines.push(`\n${q.number}. ${q.title}`);
      if (!d) lines.push('  -> Henüz seçilmedi');
      else if (d.optionId === 'opt4') {
        lines.push(`  -> Yazılı Talimat: ${d.customText || '(boş)'}`);
      } else {
        lines.push(`  -> [${d.optionBadge}] ${d.optionTitle}`);
      }
    });
    return lines.join('\n');
  }, [decisions, stats.answered]);

  const updatePromptText = useMemo(() => {
    const approvedLines = BOSS_QUESTIONS.map((q) => {
      const d = decisions[q.id];
      if (!d) return `- Madde ${q.number}: BEKLİYOR`;
      if (d.optionId === 'opt4') {
        return `- Madde ${q.number} (${q.title}): YAZILI TALİMAT -> "${d.customText || ''}"`;
      }
      return `- Madde ${q.number} (${q.title}): [${d.optionBadge}] ${d.optionTitle}`;
    });
    return [
      'Aşağıdaki yönetici onaylarını yalnızca ilgili bölümlere uygula (onaysız ekstra bilgi ekleme):',
      '',
      ...approvedLines,
    ].join('\n');
  }, [decisions]);

  const handleCopy = async (text, mode) => {
    try {
      await copyTextSafely(text);
      setCopiedMode(mode);
      setTimeout(() => setCopiedMode(''), 2200);
    } catch {
      // ignore
    }
  };

  const handleDownloadJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      stats,
      decisions,
      activityLogs: logs,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `boss-live-audit-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadCsv = () => {
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = [
      ['Tarih/Saat', 'İşlem', 'Madde No', 'Önceki', 'Yeni', 'Seçenek / Not', 'Cihaz', 'Oturum'].map(esc).join(','),
      ...logs.map((l) =>
        [
          formatTimestamp(l.clientTimeMs, l.createdAt),
          EVENT_LABELS[l.eventType]?.label || l.eventType,
          l.questionNumber || '',
          OPTION_LABEL_MAP[l.previousOptionId] || l.previousOptionId || '',
          OPTION_LABEL_MAP[l.newOptionId] || l.newOptionId || '',
          l.customText || l.optionTitle || l.detail || '',
          `${l.deviceLabel || ''} ${l.viewport || ''}`.trim(),
          l.sessionId || '',
        ]
          .map(esc)
          .join(',')
      ),
    ];
    const blob = new Blob(['\uFEFF' + rows.join('\n')], {
      type: 'text/csv;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `boss-click-history-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const ringR = 26;
  const ringCirc = 2 * Math.PI * ringR;
  const ringOffset = ringCirc - (stats.pct / 100) * ringCirc;

  return (
    <div className="app-viewport">
      <div className="mobile-shell" style={{ maxWidth: 620 }}>
        <header className="app-header">
          <div className="header-top-row">
            <div className="brand-group">
              <div className="brand-icon" aria-hidden="true">
                <Activity size={20} />
              </div>
              <div className="brand-texts">
                <div className="brand-title">Operasyon Komuta Merkezi</div>
                <div className="brand-sub">Patron Canlı Senkron & Denetim Kaydı</div>
              </div>
            </div>

            <div className="header-actions">
              <button
                type="button"
                className="icon-pill-btn"
                onClick={() => setAlertsEnabled((v) => !v)}
                aria-label="Sesli bildirimleri aç/kapat"
                title="Yeni tıklama sesi"
              >
                {alertsEnabled ? <Bell size={15} /> : <BellOff size={15} />}
              </button>
              <button
                type="button"
                className="icon-pill-btn"
                onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
                aria-label="Gece / gündüz teması"
              >
                {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
              </button>
              <div
                className="save-status-pill"
                style={{
                  color: connState === 'error' ? 'var(--accent-danger)' : undefined,
                  background: connState === 'error' ? 'var(--accent-danger-soft)' : undefined,
                }}
              >
                <Radio size={12} />
                <span>
                  {connState === 'live' ? 'Canlı' : connState === 'error' ? 'Hata' : '...'}
                </span>
              </div>
            </div>
          </div>
        </header>

        <main className="app-main" style={{ paddingBottom: 36 }}>
          {newEventToast && <div className="sync-toast">🔔 {newEventToast}</div>}

          {/* SVG Analytics Hero */}
          <section className="boss-hero">
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
              <svg width="68" height="68" viewBox="0 0 68 68" aria-label={`Tamamlanma %${stats.pct}`}>
                <circle
                  cx="34"
                  cy="34"
                  r={ringR}
                  fill="none"
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth="7"
                />
                <circle
                  cx="34"
                  cy="34"
                  r={ringR}
                  fill="none"
                  stroke="#f2cf7e"
                  strokeWidth="7"
                  strokeDasharray={ringCirc}
                  strokeDashoffset={ringOffset}
                  strokeLinecap="round"
                  transform="rotate(-90 34 34)"
                />
                <text
                  x="34"
                  y="39"
                  textAnchor="middle"
                  fontSize="14"
                  fontWeight="800"
                  fill="#ffffff"
                >
                  %{stats.pct}
                </text>
              </svg>

              <div className="bento-grid-2" style={{ flex: 1, minWidth: 200 }}>
                <div className="hero-stat-box">
                  <div className="hero-stat-label">Onaylanan Karar</div>
                  <div className="hero-stat-val">
                    {stats.answered} / {BOSS_QUESTIONS.length}
                  </div>
                </div>
                <div className="hero-stat-box">
                  <div className="hero-stat-label">Bekleyen Kritik</div>
                  <div className="hero-stat-val">{stats.criticalPending} Adet</div>
                </div>
                <div className="hero-stat-box">
                  <div className="hero-stat-label">Toplam Hareket</div>
                  <div className="hero-stat-val">{logs.length}</div>
                </div>
                <div className="hero-stat-box">
                  <div className="hero-stat-label">Benzersiz Oturum</div>
                  <div className="hero-stat-val">{stats.uniqueSessions}</div>
                </div>
              </div>
            </div>

            <div className="action-grid" style={{ marginTop: 12 }}>
              <button
                type="button"
                className="secondary-btn"
                onClick={() => handleCopy(summaryText, 'summary')}
                style={{ fontSize: '0.75rem' }}
              >
                <Copy size={14} />
                <span>{copiedMode === 'summary' ? 'Kopyalandı ✓' : 'Özeti Kopyala'}</span>
              </button>
              <button
                type="button"
                className="secondary-btn"
                onClick={() => handleCopy(updatePromptText, 'prompt')}
                style={{ fontSize: '0.75rem' }}
              >
                <Layers size={14} />
                <span>
                  {copiedMode === 'prompt' ? 'Prompt Hazır ✓' : 'Aktarım Promptu'}
                </span>
              </button>
              <button
                type="button"
                className="secondary-btn"
                onClick={handleDownloadCsv}
                style={{ fontSize: '0.75rem' }}
              >
                <FileSpreadsheet size={14} />
                <span>CSV / Excel İndir</span>
              </button>
              <button
                type="button"
                className="secondary-btn"
                onClick={handleDownloadJson}
                style={{ fontSize: '0.75rem' }}
              >
                <Download size={14} />
                <span>JSON İndir</span>
              </button>
            </div>
          </section>

          {/* 12-Cell Interactive Status Heatmap */}
          <section className="card">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                marginBottom: 8,
                flexWrap: 'wrap',
              }}
            >
              <h2 className="section-title" style={{ fontSize: '0.94rem' }}>
                12 Madde Karar Isı Haritası
              </h2>
              <button
                type="button"
                className="secondary-btn"
                style={{ minHeight: 32, padding: '4px 10px', fontSize: '0.72rem' }}
                onClick={() => window.print()}
              >
                <Printer size={13} />
                <span>Yazdır</span>
              </button>
            </div>
            <div className="heatmap-grid">
              {BOSS_QUESTIONS.map((q) => {
                const d = decisions[q.id];
                let cls = 'pending';
                if (d?.optionId === 'opt4' && (d.customText || '').trim()) cls = 'custom';
                else if (d?.optionId === 'opt3') cls = 'later';
                else if (d?.optionId === 'opt1' || d?.optionId === 'opt2') cls = 'approved';

                return (
                  <button
                    key={q.id}
                    type="button"
                    className={`heatmap-cell ${cls}`}
                    onClick={() => {
                      setActiveTab('history');
                      setQuestionFilter(q.id);
                    }}
                    title={q.title}
                  >
                    <div>{q.number}</div>
                    <div style={{ fontSize: '0.62rem', marginTop: 2 }}>
                      {cls === 'approved'
                        ? '✓'
                        : cls === 'custom'
                        ? '✍️'
                        : cls === 'later'
                        ? '⏳'
                        : '•'}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Main Tab Switcher */}
          <div className="explainer-tabs">
            <button
              type="button"
              className={`explainer-tab ${activeTab === 'history' ? 'active' : ''}`}
              onClick={() => setActiveTab('history')}
            >
              <History size={13} style={{ verticalAlign: 'middle', marginInlineEnd: 4 }} />
              Akış ({logs.length})
            </button>
            <button
              type="button"
              className={`explainer-tab ${activeTab === 'sessions' ? 'active' : ''}`}
              onClick={() => setActiveTab('sessions')}
            >
              <Smartphone size={13} style={{ verticalAlign: 'middle', marginInlineEnd: 4 }} />
              Oturumlar ({sessionGroups.length})
            </button>
            <button
              type="button"
              className={`explainer-tab ${activeTab === 'decisions' ? 'active' : ''}`}
              onClick={() => setActiveTab('decisions')}
            >
              <CheckCircle2 size={13} style={{ verticalAlign: 'middle', marginInlineEnd: 4 }} />
              Kararlar ({stats.answered}/12)
            </button>
          </div>

          {activeTab === 'history' && (
            <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="search-box">
                <Search size={16} />
                <input
                  type="search"
                  className="search-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Geçmişte ara (Türkçe İ/ı ve Arapça uyumlu)..."
                />
              </div>

              <div className="pillar-tabs">
                {[
                  { id: 'all', label: 'Tümü' },
                  { id: 'choices', label: 'Seçimler & Yazılar' },
                  { id: 'navigation', label: 'Sayfa & Filtre' },
                  { id: 'exports', label: 'Paylaşım & Sıfırlama' },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    className={`pillar-tab ${eventFilter === f.id ? 'active' : ''}`}
                    onClick={() => setEventFilter(f.id)}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <select
                value={questionFilter}
                onChange={(e) => setQuestionFilter(e.target.value)}
                style={{
                  width: '100%',
                  minHeight: 42,
                  padding: '8px 12px',
                  borderRadius: 12,
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-card)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                }}
              >
                <option value="all">Tüm Maddeler (01 - {BOSS_QUESTIONS.length})</option>
                {BOSS_QUESTIONS.map((q) => (
                  <option key={q.id} value={q.id}>
                    Madde {q.number}: {q.title}
                  </option>
                ))}
              </select>

              {filteredLogs.length === 0 ? (
                <div className="card-compact" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                  Henüz bu filtrede kayıt yok. Patron{' '}
                  <a href="./boss.html" style={{ color: 'var(--bg-emerald)', fontWeight: 700 }}>
                    boss.html
                  </a>{' '}
                  sayfasında işlem yaptıkça anlık görünür.
                </div>
              ) : (
                filteredLogs.map((log) => {
                  const meta = EVENT_LABELS[log.eventType] || {
                    label: log.eventType,
                    tone: 'neutral',
                  };
                  const hasTransition =
                    log.previousOptionId && log.newOptionId && log.previousOptionId !== log.newOptionId;
                  return (
                    <article key={log.id} className="card-compact">
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 8,
                          marginBottom: 6,
                          flexWrap: 'wrap',
                        }}
                      >
                        <span
                          className={`option-badge ${
                            meta.tone === 'gold'
                              ? 'creative'
                              : meta.tone === 'emerald'
                              ? 'custom'
                              : ''
                          }`}
                          style={
                            meta.tone === 'danger'
                              ? { background: 'var(--accent-danger-soft)', color: 'var(--accent-danger)' }
                              : undefined
                          }
                        >
                          {meta.label}
                        </span>
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 4,
                            fontSize: '0.7rem',
                            color: 'var(--text-muted)',
                            fontWeight: 600,
                          }}
                        >
                          <Clock size={11} />
                          <span>{formatTimestamp(log.clientTimeMs, log.createdAt)}</span>
                        </span>
                      </div>

                      {log.questionTitle && (
                        <div style={{ fontSize: '0.83rem', fontWeight: 800, marginBottom: 4 }} dir="rtl">
                          {log.questionNumber ? `(${log.questionNumber}) ` : ''}
                          {log.questionTitle}
                        </div>
                      )}

                      {hasTransition && (
                        <div
                          style={{
                            fontSize: '0.74rem',
                            fontWeight: 700,
                            color: 'var(--accent-gold-ink)',
                            background: 'var(--accent-gold-soft)',
                            padding: '4px 8px',
                            borderRadius: 8,
                            marginBottom: 5,
                            display: 'inline-block',
                          }}
                        >
                          Önceki: {OPTION_LABEL_MAP[log.previousOptionId] || log.previousOptionId} → Yeni:{' '}
                          {OPTION_LABEL_MAP[log.newOptionId] || log.newOptionId}
                        </div>
                      )}

                      {log.optionTitle && (
                        <div
                          style={{ fontSize: '0.8rem', color: 'var(--bg-emerald)', fontWeight: 700, marginBottom: 4 }}
                          dir="rtl"
                        >
                          {log.optionBadge ? `[${log.optionBadge}] ` : ''}
                          {log.optionTitle}
                        </div>
                      )}

                      {log.customText && (
                        <div
                          style={{
                            background: 'var(--bg-app)',
                            border: '1px solid var(--border-subtle)',
                            borderRadius: 10,
                            padding: '8px 10px',
                            fontSize: '0.79rem',
                            marginBottom: 5,
                          }}
                          dir="rtl"
                        >
                          ✍️ {log.customText}
                        </div>
                      )}

                      {!hasTransition && log.detail && (
                        <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginBottom: 5 }}>
                          {log.detail}
                        </div>
                      )}

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                          fontSize: '0.69rem',
                          color: 'var(--text-muted)',
                          borderTop: '1px solid var(--border-subtle)',
                          paddingTop: 5,
                          flexWrap: 'wrap',
                        }}
                      >
                        <span>
                          {log.deviceLabel} • {log.viewport}
                        </span>
                        <span>Oturum: {log.sessionId}</span>
                      </div>
                    </article>
                  );
                })
              )}
            </section>
          )}

          {activeTab === 'sessions' && (
            <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {sessionGroups.length === 0 ? (
                <div className="card-compact" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                  Henüz kayıtlı ziyaret oturumu bulunmuyor.
                </div>
              ) : (
                sessionGroups.map((g) => {
                  const durationSec = Math.max(0, Math.round((g.maxMs - g.minMs) / 1000));
                  const mins = Math.floor(durationSec / 60);
                  const secs = durationSec % 60;
                  return (
                    <article key={g.sessionId} className="card-compact">
                      <div className="question-top">
                        <span className="track-badge" style={{ marginBottom: 0 }}>
                          <Smartphone size={12} />
                          <span>{g.deviceLabel}</span>
                        </span>
                        <span className="track-badge gold" style={{ marginBottom: 0 }}>
                          {g.events.length} hareket • {mins}dk {secs}sn
                        </span>
                      </div>
                      <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginBottom: 6 }}>
                        Oturum: {g.sessionId} • Ekran: {g.viewport} • Son:{' '}
                        {formatTimestamp(g.maxMs)}
                      </div>
                      <div className="chip-list">
                        {g.events.slice(0, 5).map((ev) => (
                          <div key={ev.id} style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                            • <strong>{EVENT_LABELS[ev.eventType]?.label || ev.eventType}</strong>
                            {ev.questionNumber ? ` (Madde ${ev.questionNumber})` : ''} —{' '}
                            {formatTimestamp(ev.clientTimeMs, ev.createdAt).slice(11)}
                          </div>
                        ))}
                      </div>
                    </article>
                  );
                })
              )}
            </section>
          )}

          {activeTab === 'decisions' && (
            <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="pillar-tabs">
                {[
                  { id: 'all', label: `Tümü (${BOSS_QUESTIONS.length})` },
                  { id: 'custom', label: `Yazılı Talimatlar (${stats.customCount})` },
                  { id: 'later', label: `Ertelenenler (${stats.laterCount})` },
                  { id: 'critical_pending', label: `Kritik Bekleyen (${stats.criticalPending})` },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    className={`pillar-tab ${decisionFilter === f.id ? 'active' : ''}`}
                    onClick={() => setDecisionFilter(f.id)}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {filteredDecisions.map((q) => {
                const d = decisions[q.id];
                const isDone =
                  Boolean(d?.optionId) &&
                  (d.optionId !== 'opt4' || Boolean((d.customText || '').trim()));

                return (
                  <article
                    key={q.id}
                    className={`question-card ${isDone ? 'answered' : ''}`}
                    style={{ padding: 13 }}
                  >
                    <div className="question-top">
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span className="question-num">Madde {q.number}</span>
                        <span className={`importance-tag ${q.importance}`}>
                          {q.importance === 'critical'
                            ? 'Çok Önemli'
                            : q.importance === 'important'
                            ? 'Önemli'
                            : 'Tamamlayıcı'}
                        </span>
                      </div>
                      {isDone ? (
                        <span className="question-done-tag">
                          <CheckCircle2 size={12} />
                          <span>{formatTimestamp(d.updatedAtMs, d.updatedAt)}</span>
                        </span>
                      ) : (
                        <span className="question-pending-tag">Bekliyor</span>
                      )}
                    </div>

                    <h2 className="question-title" dir="rtl" style={{ fontSize: '0.88rem' }}>
                      {q.title}
                    </h2>

                    {d ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        <div
                          style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--bg-emerald)' }}
                          dir="rtl"
                        >
                          [{d.optionBadge}] {d.optionTitle}
                        </div>
                        {d.customText && (
                          <div
                            style={{
                              background: 'var(--bg-app)',
                              borderRadius: 10,
                              padding: '8px 10px',
                              fontSize: '0.8rem',
                            }}
                            dir="rtl"
                          >
                            ✍️ {d.customText}
                          </div>
                        )}
                        <div style={{ fontSize: '0.69rem', color: 'var(--text-muted)' }}>
                          Cihaz: {d.deviceLabel} • Oturum: {d.sessionId}
                        </div>
                      </div>
                    ) : (
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                        Henüz seçim yapılmadı.
                      </div>
                    )}
                  </article>
                );
              })}
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
