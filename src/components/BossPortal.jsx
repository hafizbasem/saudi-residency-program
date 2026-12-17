import {
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Download,
  FileText,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { BOSS_CATEGORIES, BOSS_QUESTIONS } from '../data/bossQuestions';

const STORAGE_KEY = 'hajj_boss_decisions_v1';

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
  const [activeCategory, setActiveCategory] = useState('all');
  const [showExportSheet, setShowExportSheet] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.documentElement.lang = 'ar';
    document.documentElement.dir = 'rtl';
    document.title = 'لوحة اعتماد القرارات | برنامج الإقامات والحج';
  }, []);

  const persistAnswers = (nextAnswers) => {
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

  const handleSelectOption = (questionId, optionId) => {
    const prev = answers[questionId] || {};
    persistAnswers({
      ...answers,
      [questionId]: {
        ...prev,
        optionId,
        savedAt: new Date().toISOString(),
      },
    });
  };

  const handleCustomTextChange = (questionId, customText) => {
    const prev = answers[questionId] || {};
    persistAnswers({
      ...answers,
      [questionId]: {
        ...prev,
        optionId: 'opt4',
        customText,
        savedAt: new Date().toISOString(),
      },
    });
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
  };

  const answeredCount = useMemo(() => {
    return BOSS_QUESTIONS.filter((q) => {
      const a = answers[q.id];
      if (!a || !a.optionId) return false;
      if (a.optionId === 'opt4') return Boolean((a.customText || '').trim());
      return true;
    }).length;
  }, [answers]);

  const progressPct = Math.round((answeredCount / BOSS_QUESTIONS.length) * 100);

  const visibleQuestions = useMemo(() => {
    if (activeCategory === 'all') return BOSS_QUESTIONS;
    return BOSS_QUESTIONS.filter((q) => q.category === activeCategory);
  }, [activeCategory]);

  const formattedReport = useMemo(() => {
    const lines = [
      '📋 *تقرير القرارات المعتمدة — برنامج الإقامات السعودية للأتراك*',
      `📅 تاريخ التحديث: ${
        updatedAt ? new Date(updatedAt).toLocaleString('ar-EG') : 'الآن'
      }`,
      `✅ البنود المحسومة: ${answeredCount} من ${BOSS_QUESTIONS.length}`,
      '────────────────────────',
    ];

    BOSS_QUESTIONS.forEach((q) => {
      const a = answers[q.id];
      const chosen = q.options.find((o) => o.id === a?.optionId);
      lines.push(`\n${q.number}. ${q.title}`);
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

  const handleCopyReport = async () => {
    try {
      await navigator.clipboard.writeText(formattedReport);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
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
  };

  const handleShareWhatsApp = async () => {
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
                <div className="brand-title">بوابة اعتماد المدير التنفيذي</div>
                <div className="brand-sub">برنامج الإقامات السعودية للأتراك</div>
              </div>
            </div>

            <div className="save-status-pill" aria-live="polite">
              <CheckCircle2 size={13} />
              <span>{updatedAt ? 'محفوظ تلقائيًا' : 'جاهز للحفظ'}</span>
            </div>
          </div>
        </header>

        <main className="app-main">
          {/* Executive Overview & Progress */}
          <section className="boss-hero">
            <div className="hero-badge">
              <Sparkles size={13} />
              <span>صفحة قرارات خاصة بالإدارة</span>
            </div>

            <h1 className="hero-title" style={{ fontSize: '1.16rem', marginBottom: 6 }}>
              استبيان الاعتماد النهائي للتطبيق
            </h1>
            <p
              style={{
                margin: 0,
                fontSize: '0.8rem',
                lineHeight: 1.55,
                color: 'rgba(255,255,255,0.88)',
              }}
            >
              يرجى اختيار التوجيه المناسب لكل بند من البنود العشرة أدناه؛ يُحفظ كل قرار فورًا في
              النظام، ويمكنكم اعتماده وإرساله بضغطة زر.
            </p>

            <div className="progress-card">
              <div className="progress-row">
                <span>
                  نسبة الإنجاز: {answeredCount} من {BOSS_QUESTIONS.length}
                </span>
                <span>{progressPct}%</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${progressPct}%` }} />
              </div>
            </div>
          </section>

          {/* Category Filter */}
          <div className="pillar-tabs" role="tablist">
            {BOSS_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`pillar-tab ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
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
                <div className="question-top">
                  <span className="question-num">بند {q.number}</span>
                  {isComplete ? (
                    <span className="question-done-tag">
                      <CheckCircle2 size={13} />
                      <span>تم الاعتماد والحفظ</span>
                    </span>
                  ) : (
                    <span className="question-pending-tag">بانتظار القرار</span>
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
                          onClick={() => handleSelectOption(q.id, opt.id)}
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
                                handleCustomTextChange(q.id, e.target.value)
                              }
                              placeholder="اكتب قراركم أو الصياغة المعتمدة هنا... (يُحفظ تلقائيًا أثناء الكتابة)"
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
            onClick={() => setShowExportSheet(true)}
          >
            <ClipboardCheck size={17} />
            <span>
              اعتماد وإرسال القرارات ({answeredCount}/{BOSS_QUESTIONS.length})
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
