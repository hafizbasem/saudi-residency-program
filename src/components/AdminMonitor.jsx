import {
  Activity,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  History,
  Radio,
  Search,
  Smartphone,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { BOSS_QUESTIONS } from '../data/bossQuestions';
import {
  subscribeActivityLogs,
  subscribeDecisions,
} from '../lib/firebaseSync';

const EVENT_LABELS = {
  page_open: { label: 'Sayfa Açıldı', tone: 'neutral' },
  category_filter: { label: 'Kategori Filtresi', tone: 'neutral' },
  option_select: { label: 'Seçenek Tıklandı', tone: 'emerald' },
  custom_text_save: { label: 'Yazılı Karar Kaydedildi', tone: 'gold' },
  export_open: { label: 'Özet Ekranı Açıldı', tone: 'neutral' },
  export_copy: { label: 'Rapor Kopyalandı', tone: 'neutral' },
  export_download: { label: 'JSON İndirildi', tone: 'neutral' },
  export_whatsapp: { label: 'WhatsApp Paylaşıldı', tone: 'emerald' },
  reset_all: { label: 'Kararlar Sıfırlandı', tone: 'danger' },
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

export function AdminMonitor() {
  const [decisions, setDecisions] = useState({});
  const [logs, setLogs] = useState([]);
  const [connState, setConnState] = useState('connecting');
  const [activeTab, setActiveTab] = useState('history');
  const [eventFilter, setEventFilter] = useState('all');
  const [questionFilter, setQuestionFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.documentElement.lang = 'tr';
    document.documentElement.dir = 'ltr';
    document.title = 'Canlı İzleme & Tıklama Geçmişi | Yönetici Paneli';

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
      },
      () => setConnState('error'),
      300
    );

    return () => {
      unsubDecisions();
      unsubLogs();
    };
  }, []);

  const answeredCount = useMemo(() => {
    return BOSS_QUESTIONS.filter((q) => {
      const d = decisions[q.id];
      if (!d || !d.optionId) return false;
      if (d.optionId === 'opt4') return Boolean((d.customText || '').trim());
      return true;
    }).length;
  }, [decisions]);

  const filteredLogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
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

      if (questionFilter !== 'all' && item.questionId !== questionFilter) {
        return false;
      }

      if (!q) return true;
      const haystack = [
        item.questionTitle,
        item.optionTitle,
        item.customText,
        item.detail,
        item.deviceLabel,
        item.newOptionId,
        item.previousOptionId,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [logs, eventFilter, questionFilter, searchQuery]);

  const summaryText = useMemo(() => {
    const latestMs = Object.values(decisions).reduce(
      (max, d) => Math.max(max, d?.updatedAtMs || 0),
      0
    );
    const lines = [
      `Canlı Karar Özeti (${answeredCount}/${BOSS_QUESTIONS.length})`,
      `Son Güncelleme: ${latestMs ? formatTimestamp(latestMs) : 'Henüz işlem yok'}`,
      '----------------------------',
    ];
    BOSS_QUESTIONS.forEach((q) => {
      const d = decisions[q.id];
      lines.push(`\n${q.number}. ${q.title}`);
      if (!d) {
        lines.push('  -> Henüz seçilmedi');
      } else if (d.optionId === 'opt4') {
        lines.push(`  -> Yazılı Talimat: ${d.customText || '(boş)'}`);
      } else {
        lines.push(`  -> [${d.optionBadge}] ${d.optionTitle}`);
      }
    });
    return lines.join('\n');
  }, [decisions, answeredCount]);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleDownloadSnapshot = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      answeredCount,
      totalQuestions: BOSS_QUESTIONS.length,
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

  return (
    <div className="app-viewport">
      <div className="mobile-shell" style={{ maxWidth: 560 }}>
        {/* Header */}
        <header className="app-header">
          <div className="header-top-row">
            <div className="brand-group">
              <div className="brand-icon" aria-hidden="true">
                <Activity size={20} />
              </div>
              <div className="brand-texts">
                <div className="brand-title">Canlı İzleme & Geçmiş Paneli</div>
                <div className="brand-sub">Patron Telefonu Gerçek Zamanlı Senkron</div>
              </div>
            </div>

            <div
              className="save-status-pill"
              style={{
                background:
                  connState === 'live'
                    ? 'rgba(11, 59, 46, 0.12)'
                    : connState === 'error'
                    ? 'rgba(156, 43, 43, 0.12)'
                    : 'var(--accent-gold-soft)',
                color: connState === 'error' ? '#9c2b2b' : 'var(--bg-emerald)',
              }}
            >
              <Radio size={13} />
              <span>
                {connState === 'live'
                  ? 'Canlı Akış Aktif'
                  : connState === 'error'
                  ? 'Bağlantı Hatası'
                  : 'Bağlanıyor...'}
              </span>
            </div>
          </div>
        </header>

        <main className="app-main" style={{ paddingBottom: 32 }}>
          {/* Stats Hero */}
          <section className="boss-hero">
            <div className="hero-stats" style={{ marginBottom: 12 }}>
              <div className="hero-stat-box">
                <div className="hero-stat-label">Onaylanan Kararlar</div>
                <div className="hero-stat-val">
                  {answeredCount} / {BOSS_QUESTIONS.length} Madde
                </div>
              </div>
              <div className="hero-stat-box">
                <div className="hero-stat-label">Kayıtlı İşlem Geçmişi</div>
                <div className="hero-stat-val">{logs.length} Hareket</div>
              </div>
            </div>

            <div className="action-grid" style={{ marginTop: 0 }}>
              <button
                type="button"
                className="secondary-btn"
                onClick={handleCopySummary}
                style={{ padding: '10px 12px', fontSize: '0.78rem' }}
              >
                <Copy size={14} />
                <span>{copied ? 'Kopyalandı ✓' : 'Kararları Kopyala'}</span>
              </button>
              <button
                type="button"
                className="secondary-btn"
                onClick={handleDownloadSnapshot}
                style={{ padding: '10px 12px', fontSize: '0.78rem' }}
              >
                <Download size={14} />
                <span>Tam Geçmişi İndir (JSON)</span>
              </button>
            </div>
          </section>

          {/* Main Tab Switcher */}
          <div className="segment-control" style={{ margin: 0 }}>
            <button
              type="button"
              className={`segment-btn ${activeTab === 'history' ? 'active' : ''}`}
              onClick={() => setActiveTab('history')}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <History size={15} />
                <span>Tıklama Geçmişi ({logs.length})</span>
              </span>
            </button>
            <button
              type="button"
              className={`segment-btn ${activeTab === 'decisions' ? 'active' : ''}`}
              onClick={() => setActiveTab('decisions')}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <CheckCircle2 size={15} />
                <span>Güncel Kararlar ({answeredCount}/{BOSS_QUESTIONS.length})</span>
              </span>
            </button>
          </div>

          {activeTab === 'history' ? (
            <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {/* Search & Filters */}
              <div className="search-box">
                <Search size={16} />
                <input
                  type="search"
                  className="search-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Geçmişte ara (cihaz, seçenek, yazılı not...)"
                />
              </div>

              <div className="pillar-tabs">
                {[
                  { id: 'all', label: 'Tüm Hareketler' },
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
                  padding: '10px 12px',
                  borderRadius: 12,
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-card)',
                  fontSize: '0.82rem',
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

              {/* Activity Timeline Feed */}
              {filteredLogs.length === 0 ? (
                <div className="card-compact" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                  Henüz bu filtreye uygun tıklama kaydı bulunmuyor. Patron{' '}
                  <a href="./boss.html" style={{ color: 'var(--bg-emerald)', fontWeight: 700 }}>
                    boss.html
                  </a>{' '}
                  sayfasında işlem yaptıkça anlık olarak burada görünecektir.
                </div>
              ) : (
                filteredLogs.map((log) => {
                  const meta = EVENT_LABELS[log.eventType] || {
                    label: log.eventType,
                    tone: 'neutral',
                  };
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
                              ? { background: 'rgba(156,43,43,0.12)', color: '#9c2b2b' }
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
                            fontSize: '0.72rem',
                            color: 'var(--text-muted)',
                            fontWeight: 600,
                          }}
                        >
                          <Clock size={12} />
                          <span>{formatTimestamp(log.clientTimeMs, log.createdAt)}</span>
                        </span>
                      </div>

                      {log.questionTitle && (
                        <div
                          style={{
                            fontSize: '0.84rem',
                            fontWeight: 800,
                            color: 'var(--text-primary)',
                            marginBottom: 4,
                          }}
                          dir="rtl"
                        >
                          {log.questionNumber ? `(${log.questionNumber}) ` : ''}
                          {log.questionTitle}
                        </div>
                      )}

                      {log.optionTitle && (
                        <div
                          style={{
                            fontSize: '0.81rem',
                            color: 'var(--bg-emerald)',
                            fontWeight: 700,
                            marginBottom: 4,
                          }}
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
                            fontSize: '0.8rem',
                            color: 'var(--text-primary)',
                            marginBottom: 6,
                          }}
                          dir="rtl"
                        >
                          ✍️ {log.customText}
                        </div>
                      )}

                      {log.detail && (
                        <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginBottom: 6 }}>
                          {log.detail}
                        </div>
                      )}

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                          fontSize: '0.7rem',
                          color: 'var(--text-muted)',
                          borderTop: '1px solid var(--border-subtle)',
                          paddingTop: 6,
                          flexWrap: 'wrap',
                        }}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                          <Smartphone size={11} />
                          <span>
                            {log.deviceLabel} • {log.viewport}
                          </span>
                        </span>
                        <span>Oturum: {log.sessionId}</span>
                      </div>
                    </article>
                  );
                })
              )}
            </section>
          ) : (
            <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {BOSS_QUESTIONS.map((q) => {
                const d = decisions[q.id];
                const isDone =
                  Boolean(d?.optionId) &&
                  (d.optionId !== 'opt4' || Boolean((d.customText || '').trim()));

                return (
                  <article
                    key={q.id}
                    className={`question-card ${isDone ? 'answered' : ''}`}
                    style={{ padding: 14 }}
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
                          <CheckCircle2 size={13} />
                          <span>{formatTimestamp(d.updatedAtMs, d.updatedAt)}</span>
                        </span>
                      ) : (
                        <span className="question-pending-tag">Bekliyor</span>
                      )}
                    </div>

                    <h2 className="question-title" dir="rtl" style={{ fontSize: '0.9rem' }}>
                      {q.title}
                    </h2>

                    {d ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        <div
                          style={{
                            fontSize: '0.82rem',
                            fontWeight: 700,
                            color: 'var(--bg-emerald)',
                          }}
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
                              fontSize: '0.81rem',
                            }}
                            dir="rtl"
                          >
                            ✍️ {d.customText}
                          </div>
                        )}
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                          Cihaz: {d.deviceLabel} • Oturum: {d.sessionId}
                        </div>
                      </div>
                    ) : (
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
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
