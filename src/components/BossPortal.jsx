import {
  CheckCircle2,
  ClipboardCheck,
  Cloud,
  Copy,
  Download,
  FileText,
  Flame,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BOSS_CATEGORIES,
  BOSS_IMPORTANCE_LEVELS,
  BOSS_QUESTIONS,
} from '../data/bossQuestions';
import {
  clearDecisionsInCloud,
  logBossActivity,
  saveDecisionToCloud,
  subscribeDecisions,
} from '../lib/firebaseSync';

const STORAGE_KEY = 'hajj_boss_decisions_v2';

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { answers: {}, updatedAt: null };
    const parsed = JSON.parse(raw);
    return {
      answers: parsed.answers || {},
      updatedAt: parsed.updatedAt || null,
    };
  } catch {
    return { answers: {}, updatedAt: null };
  }
}

export function BossPortal() {
  const initial = useMemo(() => loadSavedState(), []);
  const [answers, setAnswers] = useState(initial.answers);
  const [updatedAt, setUpdatedAt] = useState(initial.updatedAt);
  const [cloudStatus, setCloudStatus] = useState('connecting');
  const [activeImportance, setActiveImportance] = useState('all');
  const [activeCategory, setActiveCategory] = useState('all');
  const [showExportSheet, setShowExportSheet] = useState(false);
  const [copied, setCopied] = useState(false);

  const textSaveTimers = useRef({});
  const hasLoggedOpen = useRef(false);

  useEffect(() => {
    document.documentElement.lang = 'ar';
    document.documentElement.dir = 'rtl';
    document.title = 'لوحة اعتماد القرارات الجوهرية | برنامج الإقامات والحج';
  }, []);

  useEffect(() => {
    if (!hasLoggedOpen.current) {
      hasLoggedOpen.current = true;
      logBossActivity({
        eventType: 'page_open',
        detail: 'Opened Arabic Boss Decision Portal v2 (boss.html)',
      }).catch(() => {});
    }

    const unsubscribe = subscribeDecisions(
      (cloudMap) => {
        setCloudStatus('synced');
        if (Object.keys(cloudMap).length === 0) {
          setAnswers((prev) => {
            if (Object.keys(prev).length === 0) return prev;
            try {
              localStorage.removeItem(STORAGE_KEY);
            } catch {
              // ignore
            }
            return {};
          });
          return;
        }

        const merged = {};
        let latestMs = 0;
        Object.entries(cloudMap).forEach(([qId, docData]) => {
          merged[qId] = {
            optionId: docData.optionId,
            customText: docData.customText || '',
            savedAt: docData.updatedAtMs
              ? new Date(docData.updatedAtMs).toISOString()
              : new Date().toISOString(),
          };
          if ((docData.updatedAtMs || 0) > latestMs) {
            latestMs = docData.updatedAtMs;
          }
        });

        const latestIso = latestMs ? new Date(latestMs).toISOString() : new Date().toISOString();
        setAnswers(merged);
        setUpdatedAt(latestIso);
        try {
          localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({
              project: 'برنامج الإقامات السعودية للأتراك',
              updatedAt: latestIso,
              answers: merged,
            })
          );
        } catch {
          // ignore
        }
      },
      () => {
        setCloudStatus('offline');
      }
    );

    const timers = textSaveTimers.current;
    return () => {
      unsubscribe();
      Object.values(timers).forEach((t) => clearTimeout(t));
    };
  }, []);

  const persistLocal = (nextAnswers) => {
    const now = new Date().toISOString();
    setAnswers(nextAnswers);
    setUpdatedAt(now);
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          project: 'برنامج الإقامات السعودية للأتراك',
          updatedAt: now,
          answers: nextAnswers,
        })
      );
    } catch {
      // ignore storage quota issues
    }
  };

  const handleImportanceChange = (lvl) => {
    setActiveImportance(lvl.id);
    logBossActivity({
      eventType: 'category_filter',
      detail: `Importance: ${lvl.id} (${lvl.label})`,
    }).catch(() => {});
  };

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat.id);
    logBossActivity({
      eventType: 'category_filter',
      detail: `Category: ${cat.id} (${cat.label})`,
    }).catch(() => {});
  };

  const handleSelectOption = (question, option) => {
    const prev = answers[question.id] || {};
    const previousOptionId = prev.optionId || '';
    const customText = prev.customText || '';

    persistLocal({
      ...answers,
      [question.id]: {
        ...prev,
        optionId: option.id,
        savedAt: new Date().toISOString(),
      },
    });

    setCloudStatus('saving');
    saveDecisionToCloud({
      question,
      option,
      customText,
      previousOptionId,
      eventType: 'option_select',
    })
      .then(() => setCloudStatus('synced'))
      .catch(() => setCloudStatus('offline'));
  };

  const handleCustomTextChange = (question, customText) => {
    const prev = answers[question.id] || {};
    const option = question.options.find((o) => o.id === 'opt4') || question.options[3];

    persistLocal({
      ...answers,
      [question.id]: {
        ...prev,
        optionId: 'opt4',
        customText,
        savedAt: new Date().toISOString(),
      },
    });

    if (textSaveTimers.current[question.id]) {
      clearTimeout(textSaveTimers.current[question.id]);
    }

    setCloudStatus('saving');
    textSaveTimers.current[question.id] = setTimeout(() => {
      saveDecisionToCloud({
        question,
        option,
        customText,
        previousOptionId: prev.optionId || 'opt4',
        eventType: 'custom_text_save',
      })
        .then(() => setCloudStatus('synced'))
        .catch(() => setCloudStatus('offline'));
    }, 650);
  };

  const handleReset = () => {
    setAnswers({});
    setUpdatedAt(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setShowExportSheet(false);
    setCloudStatus('saving');
    clearDecisionsInCloud(BOSS_QUESTIONS.map((q) => q.id))
      .then(() => setCloudStatus('synced'))
      .catch(() => setCloudStatus('offline'));
  };

  const answeredCount = useMemo(() => {
    return BOSS_QUESTIONS.filter((q) => {
      const a = answers[q.id];
      if (!a || !a.optionId) return false;
      if (a.optionId === 'opt4') return Boolean((a.customText || '').trim());
      return true;
    }).length;
  }, [answers]);

  const criticalRemaining = useMemo(() => {
    return BOSS_QUESTIONS.filter((q) => {
      if (q.importance !== 'critical') return false;
      const a = answers[q.id];
      if (!a || !a.optionId) return true;
      if (a.optionId === 'opt4') return !(a.customText || '').trim();
      return false;
    }).length;
  }, [answers]);

  const progressPct = Math.round((answeredCount / BOSS_QUESTIONS.length) * 100);

  const visibleQuestions = useMemo(() => {
    return BOSS_QUESTIONS.filter((q) => {
      if (activeImportance !== 'all' && q.importance !== activeImportance) return false;
      if (activeCategory !== 'all' && q.category !== activeCategory) return false;
      return true;
    });
  }, [activeImportance, activeCategory]);

  const formattedReport = useMemo(() => {
    const lines = [
      '📋 *تقرير القرارات الجوهرية المعتمدة — برنامج الإقامات السعودية للأتراك*',
      `📅 تاريخ التحديث: ${
        updatedAt ? new Date(updatedAt).toLocaleString('ar-EG') : 'الآن'
      }`,
      `✅ البنود المحسومة: ${answeredCount} من ${BOSS_QUESTIONS.length}`,
      '────────────────────────',
    ];

    BOSS_QUESTIONS.forEach((q) => {
      const a = answers[q.id];
      const chosen = q.options.find((o) => o.id === a?.optionId);
      lines.push(`\n${q.number}. [${q.importanceLabel}] ${q.title}`);
      if (!chosen) {
        lines.push('   ⏳ القرار: لم يُحسم بعد');
      } else if (chosen.id === 'opt4') {
        lines.push(`   ✍️ توجيه خاص: ${(a.customText || '').trim() || 'لم يُكتب نص'}`);
      } else {
        lines.push(`   ✔️ الاختيار (${chosen.badge}): ${chosen.title}`);
      }
    });

    return lines.join('\n');
  }, [answers, answeredCount, updatedAt]);

  const handleOpenExport = () => {
    setShowExportSheet(true);
    logBossActivity({
      eventType: 'export_open',
      detail: `Opened summary (${answeredCount}/${BOSS_QUESTIONS.length} answered)`,
    }).catch(() => {});
  };

  const handleCopyReport = async () => {
    try {
      await navigator.clipboard.writeText(formattedReport);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
      logBossActivity({
        eventType: 'export_copy',
        detail: 'Copied formatted Arabic decision report',
      }).catch(() => {});
    } catch {
      // ignore clipboard restriction
    }
  };

  const handleDownloadJson = () => {
    const payload = {
      project: 'برنامج الإقامات السعودية للأتراك',
      exportedAt: new Date().toISOString(),
      answeredCount,
      totalQuestions: BOSS_QUESTIONS.length,
      decisions: BOSS_QUESTIONS.map((q) => {
        const a = answers[q.id];
        const chosen = q.options.find((o) => o.id === a?.optionId);
        return {
          questionId: q.id,
          number: q.number,
          importance: q.importance,
          importanceLabel: q.importanceLabel,
          title: q.title,
          selectedOptionId: a?.optionId || null,
          selectedBadge: chosen?.badge || null,
          selectedTitle: chosen?.title || null,
          customText: a?.customText || '',
          savedAt: a?.savedAt || null,
        };
      }),
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'boss-decisions.json';
    link.click();
    URL.revokeObjectURL(url);

    logBossActivity({
      eventType: 'export_download',
      detail: 'Downloaded boss-decisions.json',
    }).catch(() => {});
  };

  const handleShareWhatsApp = async () => {
    logBossActivity({
      eventType: 'export_whatsapp',
      detail: 'Shared decision summary via WhatsApp / System Share',
    }).catch(() => {});

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'اعتماد قرارات برنامج الإقامات السعودية للأتراك',
          text: formattedReport,
        });
        return;
      } catch {
        // fallback to WhatsApp URL
      }
    }
    const url = `https://wa.me/?text=${encodeURIComponent(formattedReport)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const statusLabel =
    cloudStatus === 'saving'
      ? 'جارٍ الحفظ بالسحابة...'
      : cloudStatus === 'synced'
      ? 'متزامن بالسحابة ✓'
      : cloudStatus === 'offline'
      ? 'محفوظ محليًا'
      : 'جارٍ الاتصال...';

  return (
    <div className="app-viewport">
      <div className="mobile-shell">
        {/* Sticky Executive Header */}
        <header className="app-header">
          <div className="header-top-row">
            <div className="brand-group">
              <div className="brand-icon" aria-hidden="true">
                <ShieldCheck size={20} />
              </div>
              <div className="brand-texts">
                <div className="brand-title">بوابة الحسم الإداري والشرعي</div>
                <div className="brand-sub">أسئلة الحاج الجوهرية — متزامن مباشرة</div>
              </div>
            </div>

            <div className="save-status-pill" aria-live="polite">
              <Cloud size={13} />
              <span>{statusLabel}</span>
            </div>
          </div>
        </header>

        <main className="app-main">
          {/* Executive Overview & Progress */}
          <section className="boss-hero">
            <div className="hero-badge">
              <Sparkles size={13} />
              <span>الأسئلة الجوهرية التي تحسم قرار الحاج</span>
            </div>

            <h1 className="hero-title" style={{ fontSize: '1.14rem', marginBottom: 6 }}>
              هل سأتمكن فعلًا من أداء الحج بأمان؟
            </h1>
            <p
              style={{
                margin: 0,
                fontSize: '0.8rem',
                lineHeight: 1.55,
                color: 'rgba(255,255,255,0.9)',
              }}
            >
              هذه الأسئلة هي أدق ما يطرحه المواطن التركي الراغب بالانضمام؛ مرتّبة حسب
              مستوى الأهمية، وكل اختيار أو توجيه تكتبه يُحفظ فورًا في النظام المركزي.
            </p>

            <div className="progress-card">
              <div className="progress-row">
                <span>
                  المُعتمد: {answeredCount} / {BOSS_QUESTIONS.length}
                </span>
                <span>
                  {criticalRemaining > 0
                    ? `متبقٍ ${criticalRemaining} بأولوية قصوى`
                    : 'حُسمت كافة الأولويات القصوى ✓'}
                </span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${progressPct}%` }} />
              </div>
            </div>
          </section>

          {/* Importance Level Filter */}
          <div className="pillar-tabs" role="tablist">
            {BOSS_IMPORTANCE_LEVELS.map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                className={`pillar-tab ${activeImportance === lvl.id ? 'active' : ''}`}
                onClick={() => handleImportanceChange(lvl)}
              >
                {lvl.label}
              </button>
            ))}
          </div>

          {/* Category Filter */}
          <div className="pillar-tabs" role="tablist">
            {BOSS_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`pillar-tab ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => handleCategoryChange(cat)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Questions List */}
          {visibleQuestions.map((q) => {
            const currentAnswer = answers[q.id] || {};
            const isComplete =
              Boolean(currentAnswer.optionId) &&
              (currentAnswer.optionId !== 'opt4' ||
                Boolean((currentAnswer.customText || '').trim()));

            return (
              <article
                key={q.id}
                className={`question-card ${isComplete ? 'answered' : ''}`}
              >
                <div className="question-top" style={{ flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span className="question-num">بند {q.number}</span>
                    <span className={`importance-tag ${q.importance}`}>
                      {q.importance === 'critical' && <Flame size={11} />}
                      <span>{q.importanceLabel}</span>
                    </span>
                  </div>
                  {isComplete ? (
                    <span className="question-done-tag">
                      <CheckCircle2 size={13} />
                      <span>تم الحفظ</span>
                    </span>
                  ) : (
                    <span className="question-pending-tag">بانتظار الحسم</span>
                  )}
                </div>

                <h2 className="question-title">{q.title}</h2>
                <p className="question-context">{q.context}</p>

                <div className="options-stack">
                  {q.options.map((opt) => {
                    const isSelected = currentAnswer.optionId === opt.id;
                    let badgeClass = 'option-badge';
                    if (opt.id === 'opt1' || opt.id === 'opt2') badgeClass += ' creative';
                    else if (opt.id === 'opt3') badgeClass += ' later';
                    else if (opt.id === 'opt4') badgeClass += ' custom';

                    return (
                      <div key={opt.id}>
                        <button
                          type="button"
                          className={`option-btn ${isSelected ? 'selected' : ''}`}
                          onClick={() => handleSelectOption(q, opt)}
                        >
                          <div className="option-head">
                            <span className={badgeClass}>{opt.badge}</span>
                            {isSelected && (
                              <CheckCircle2 size={17} color="var(--bg-emerald)" />
                            )}
                          </div>
                          <div className="option-title">{opt.title}</div>
                          <div className="option-detail">{opt.detail}</div>
                        </button>

                        {opt.requiresText && isSelected && (
                          <div className="custom-textarea-wrap">
                            <textarea
                              className="custom-textarea"
                              value={currentAnswer.customText || ''}
                              onChange={(e) =>
                                handleCustomTextChange(q, e.target.value)
                              }
                              placeholder="اكتب قراركم أو الصياغة المعتمدة هنا... (يُحفظ تلقائيًا في السحابة)"
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </main>

        {/* Sticky Bottom Action Bar */}
        <footer className="boss-footer-bar">
          <a
            href="./"
            className="secondary-btn"
            style={{ textDecoration: 'none', whiteSpace: 'nowrap' }}
          >
            <FileText size={16} />
            <span>معاينة التطبيق</span>
          </a>

          <button
            type="button"
            className="primary-btn"
            onClick={handleOpenExport}
          >
            <ClipboardCheck size={17} />
            <span>
              اعتماد وإرسال ({answeredCount}/{BOSS_QUESTIONS.length})
            </span>
          </button>
        </footer>

        {/* Export & Confirmation Bottom Sheet */}
        {showExportSheet && (
          <div
            className="sheet-backdrop"
            onClick={() => setShowExportSheet(false)}
            role="dialog"
            aria-modal="true"
          >
            <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
              <div className="sheet-handle" />
              <div className="sheet-header">
                <h2 className="sheet-title">ملخص القرارات المحفوظة في النظام</h2>
                <button
                  type="button"
                  className="close-btn"
                  onClick={() => setShowExportSheet(false)}
                  aria-label="إغلاق"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="summary-box">{formattedReport}</div>

              <div className="action-grid">
                <button
                  type="button"
                  className="primary-btn"
                  onClick={handleShareWhatsApp}
                >
                  <Send size={15} />
                  <span>إرسال عبر واتساب</span>
                </button>

                <button
                  type="button"
                  className="secondary-btn"
                  onClick={handleCopyReport}
                >
                  <Copy size={15} />
                  <span>{copied ? 'تم النسخ ✓' : 'نسخ التقرير'}</span>
                </button>

                <button
                  type="button"
                  className="secondary-btn"
                  onClick={handleDownloadJson}
                >
                  <Download size={15} />
                  <span>تحميل ملف النظام</span>
                </button>

                <button
                  type="button"
                  className="secondary-btn"
                  onClick={handleReset}
                  style={{ color: '#9c2b2b' }}
                >
                  <RotateCcw size={15} />
                  <span>إعادة ضبط</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
