import {
  CheckCircle2,
  ClipboardCheck,
  Cloud,
  Copy,
  Download,
  FileText,
  Flame,
  LayoutList,
  Mic,
  MicOff,
  Moon,
  Printer,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Square,
  Sun,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BOSS_CATEGORIES,
  BOSS_IMPORTANCE_LEVELS,
  BOSS_QUESTIONS,
} from '../data/bossQuestions';
import {
  clearDecisionsInCloud,
  getDeviceContext,
  logBossActivity,
  saveDecisionToCloud,
  subscribeDecisions,
} from '../lib/firebaseSync';
import {
  applyThemeToDocument,
  copyTextSafely,
  getInitialTheme,
} from '../lib/searchAndPrefs';
import { BottomSheet } from './BottomSheet';

const STORAGE_KEY = 'hajj_boss_decisions_v2';

const IMPACT_MAP = {
  q1_nusk_legal_hajj: 'تظهر الصياغة في بطاقة «الوضع النظامي» بالشاشة الرئيسية لتطبيق الحاج.',
  q2_mina_sharia_validity: 'تظهر في محور «المناسك والفقه» والسؤال الفقهي المباشر عن منى والجبران.',
  q3_tawaf_jamarat_logistics: 'تُحدّث تفاصيل محطة «الحرم / الجمرات» في خريطة المسار التفاعلية.',
  q4_work_obligation_sponsorship: 'تُوضّح حقوق العميل والتزاماته في السنة 1 والسنة 2 داخل صفحة التكلفة.',
  q5_visa_rejection_refund: 'تُضاف كضمان تعاقدي واضح في قسم الشفافية المالية.',
  q6_checkpoints_compliance: 'تُعرض بجانب بند «التزام الشركة الكامل» في صفحة المشاعر.',
  q7_investment_track_details: 'تُحدّث جدول المقارنة للمسار الاستثماري (60+ / بدون كفيل).',
  q8_single_women_privacy: 'تُعرض في شروط النساء المنفردات وتوزيع الشقق العائلية بشارع صدقي.',
  q9_deadline_iqama_timing: 'تُثبّت في الخطوة رقم 1 داخل الخط الزمني للتطبيق.',
  q10_family_track_docs: 'تُحدّث قائمة الاستعداد التفاعلية للمسار العائلي.',
  q11_group_hotels_multivisa: 'تُوضّح آلية طلب الترقية الاختيارية بجانب حاسبة التكلفة.',
  q12_brand_contact_media: 'تُفعّل الاسم التجاري وزر الواتساب والصور عند اعتمادكم للإطلاق.',
};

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
  const mySessionId = useMemo(() => getDeviceContext().sessionId, []);
  const [answers, setAnswers] = useState(initial.answers);
  const [updatedAt, setUpdatedAt] = useState(initial.updatedAt);
  const [cloudStatus, setCloudStatus] = useState('connecting');
  const [textSavedMsg, setTextSavedMsg] = useState('');
  const [remoteToast, setRemoteToast] = useState('');
  const [theme, setTheme] = useState(getInitialTheme);

  const [viewMode, setViewMode] = useState('focus'); // focus (default) | list
  const [focusIdx, setFocusIdx] = useState(0);
  const [activeImportance, setActiveImportance] = useState('all');
  const [activeCategory, setActiveCategory] = useState('all');

  const [showExportSheet, setShowExportSheet] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [copied, setCopied] = useState(false);

  const [recordingFor, setRecordingFor] = useState(null);
  const recognitionRef = useRef(null);
  const textSaveTimers = useRef({});
  const hasLoggedOpen = useRef(false);
  const firstCloudSnapRef = useRef(true);

  const speechSupported =
    typeof window !== 'undefined' &&
    Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);

  useEffect(() => {
    document.documentElement.lang = 'ar';
    document.documentElement.dir = 'rtl';
    document.title = 'لوحة اعتماد القرارات الجوهرية | برنامج الإقامات والحج';
  }, []);

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  useEffect(() => {
    if (!hasLoggedOpen.current) {
      hasLoggedOpen.current = true;
      logBossActivity({
        eventType: 'page_open',
        detail: 'Opened 2026 Arabic Boss Decision Cockpit (boss.html)',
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
          firstCloudSnapRef.current = false;
          return;
        }

        let updatedByOther = false;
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
          if (!firstCloudSnapRef.current && docData.sessionId && docData.sessionId !== mySessionId) {
            updatedByOther = true;
          }
        });

        firstCloudSnapRef.current = false;
        if (updatedByOther) {
          setRemoteToast('تم تحديث أحد القرارات من جهاز آخر ✓');
          setTimeout(() => setRemoteToast(''), 2800);
        }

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
      () => setCloudStatus('offline')
    );

    const timers = textSaveTimers.current;
    return () => {
      unsubscribe();
      Object.values(timers).forEach((t) => clearTimeout(t));
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
    };
  }, [mySessionId]);

  const isQuestionComplete = (q, map = answers) => {
    const a = map[q.id];
    if (!a || !a.optionId) return false;
    if (a.optionId === 'opt4') return Boolean((a.customText || '').trim());
    return true;
  };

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
      // ignore
    }
  };

  const visibleQuestions = useMemo(() => {
    return BOSS_QUESTIONS.filter((q) => {
      if (activeImportance !== 'all' && q.importance !== activeImportance) return false;
      if (activeCategory !== 'all' && q.category !== activeCategory) return false;
      return true;
    });
  }, [activeImportance, activeCategory]);

  const safeFocusIdx = Math.min(focusIdx, Math.max(0, visibleQuestions.length - 1));
  const focusedQuestion = visibleQuestions[safeFocusIdx];

  const handleSelectOption = (question, option, autoAdvance = false) => {
    const prev = answers[question.id] || {};
    const previousOptionId = prev.optionId || '';
    const customText = prev.customText || '';

    const nextMap = {
      ...answers,
      [question.id]: {
        ...prev,
        optionId: option.id,
        savedAt: new Date().toISOString(),
      },
    };
    persistLocal(nextMap);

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

    if (autoAdvance && option.id !== 'opt4' && viewMode === 'focus') {
      setTimeout(() => {
        setFocusIdx((cur) => {
          const next = visibleQuestions.findIndex(
            (item, i) => i > cur && !isQuestionComplete(item, nextMap)
          );
          if (next !== -1) return next;
          return cur < visibleQuestions.length - 1 ? cur + 1 : cur;
        });
      }, 360);
    }
  };

  const handleCustomTextChange = (question, customText, fromVoice = false) => {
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
    setTextSavedMsg('جارٍ الحفظ...');
    textSaveTimers.current[question.id] = setTimeout(() => {
      saveDecisionToCloud({
        question,
        option,
        customText,
        previousOptionId: prev.optionId || 'opt4',
        eventType: 'custom_text_save',
      })
        .then(() => {
          setCloudStatus('synced');
          setTextSavedMsg(fromVoice ? 'حُفظت الإملاء الصوتية ✓' : 'تم الحفظ بالسحابة ✓');
          setTimeout(() => setTextSavedMsg(''), 2400);
        })
        .catch(() => {
          setCloudStatus('offline');
          setTextSavedMsg('محفوظ محليًا فقط');
        });
    }, 550);
  };

  const handleToggleVoice = (question) => {
    if (!speechSupported) return;
    if (recordingFor === question.id && recognitionRef.current) {
      recognitionRef.current.stop();
      setRecordingFor(null);
      return;
    }

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SpeechRec();
    rec.lang = 'ar-SA';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    recognitionRef.current = rec;
    setRecordingFor(question.id);

    rec.onresult = (event) => {
      const spoken = event.results?.[0]?.[0]?.transcript || '';
      if (spoken.trim()) {
        const existing = (answers[question.id]?.customText || '').trim();
        const combined = existing ? `${existing} ${spoken.trim()}` : spoken.trim();
        handleCustomTextChange(question, combined, true);
      }
    };
    rec.onerror = () => setRecordingFor(null);
    rec.onend = () => setRecordingFor(null);
    rec.start();
  };

  const handleConfirmReset = () => {
    setAnswers({});
    setUpdatedAt(null);
    setFocusIdx(0);
    setShowResetConfirm(false);
    setShowExportSheet(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setCloudStatus('saving');
    clearDecisionsInCloud(BOSS_QUESTIONS.map((q) => q.id))
      .then(() => setCloudStatus('synced'))
      .catch(() => setCloudStatus('offline'));
  };

  const answeredCount = useMemo(
    () => BOSS_QUESTIONS.filter((q) => isQuestionComplete(q)).length,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [answers]
  );

  const criticalRemaining = useMemo(
    () =>
      BOSS_QUESTIONS.filter(
        (q) => q.importance === 'critical' && !isQuestionComplete(q)
      ).length,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [answers]
  );

  const progressPct = Math.round((answeredCount / BOSS_QUESTIONS.length) * 100);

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
      if (!chosen) lines.push('   ⏳ القرار: لم يُحسم بعد');
      else if (chosen.id === 'opt4') {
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
      detail: `Opened executive summary (${answeredCount}/${BOSS_QUESTIONS.length})`,
    }).catch(() => {});
  };

  const handleCopyReport = async () => {
    try {
      await copyTextSafely(formattedReport);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
      logBossActivity({
        eventType: 'export_copy',
        detail: 'Copied Arabic decision report',
      }).catch(() => {});
    } catch {
      // ignore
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
      detail: 'Shared decision summary via WhatsApp / Share',
    }).catch(() => {});
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'اعتماد قرارات برنامج الإقامات السعودية للأتراك',
          text: formattedReport,
        });
        return;
      } catch {
        // fallback
      }
    }
    window.open(
      `https://wa.me/?text=${encodeURIComponent(formattedReport)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const renderQuestionCard = (q, isFocusMode) => {
    const currentAnswer = answers[q.id] || {};
    const isComplete = isQuestionComplete(q);
    const selectedOpt = q.options.find((o) => o.id === currentAnswer.optionId);
    const isRecording = recordingFor === q.id;

    return (
      <article
        key={q.id}
        className={`question-card ${isComplete ? 'answered' : ''}`}
      >
        <div className="question-top">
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
                  onClick={() => handleSelectOption(q, opt, isFocusMode)}
                >
                  <div className="option-head">
                    <span className={badgeClass}>{opt.badge}</span>
                    {isSelected && <CheckCircle2 size={17} color="var(--bg-emerald)" />}
                  </div>
                  <div className="option-title">{opt.title}</div>
                  <div className="option-detail">{opt.detail}</div>
                </button>

                {opt.requiresText && isSelected && (
                  <div className="custom-textarea-wrap">
                    <textarea
                      className="custom-textarea"
                      value={currentAnswer.customText || ''}
                      onChange={(e) => handleCustomTextChange(q, e.target.value)}
                      placeholder="اكتب قراركم أو اضغط زر الميكروفون للتحدث بالعربية..."
                    />
                    <div className="mic-row">
                      {speechSupported ? (
                        <button
                          type="button"
                          className={`mic-btn ${isRecording ? 'recording' : ''}`}
                          onClick={() => handleToggleVoice(q)}
                        >
                          {isRecording ? <MicOff size={14} /> : <Mic size={14} />}
                          <span>
                            {isRecording ? 'جارٍ الاستماع... (إيقاف)' : 'إملاء صوتي بالعربية'}
                          </span>
                        </button>
                      ) : (
                        <span />
                      )}
                      {textSavedMsg && (
                        <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--bg-emerald)' }}>
                          {textSavedMsg}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Live Impact Preview */}
        {selectedOpt && IMPACT_MAP[q.id] && (
          <div className="impact-preview-box">
            <strong>تأثير القرار على تطبيق الحاج: </strong>
            <span>{IMPACT_MAP[q.id]}</span>
          </div>
        )}

        {isFocusMode && (
          <div className="focus-nav-row">
            <button
              type="button"
              className="secondary-btn"
              disabled={safeFocusIdx === 0}
              onClick={() => setFocusIdx((i) => Math.max(0, i - 1))}
            >
              السابق
            </button>
            <button
              type="button"
              className="secondary-btn"
              onClick={() => {
                const laterOpt = q.options.find((o) => o.id === 'opt3');
                if (laterOpt) handleSelectOption(q, laterOpt, true);
              }}
            >
              تأجيل
            </button>
            <button
              type="button"
              className="primary-btn"
              disabled={safeFocusIdx >= visibleQuestions.length - 1}
              onClick={() =>
                setFocusIdx((i) => Math.min(visibleQuestions.length - 1, i + 1))
              }
            >
              التالي
            </button>
          </div>
        )}
      </article>
    );
  };

  const statusLabel =
    cloudStatus === 'saving'
      ? 'جارٍ الحفظ...'
      : cloudStatus === 'synced'
      ? 'متزامن ✓'
      : cloudStatus === 'offline'
      ? 'محلي'
      : 'جارٍ الاتصال';

  return (
    <div className="app-viewport">
      <div className="mobile-shell">
        <header className="app-header">
          <div className="header-top-row">
            <div className="brand-group">
              <div className="brand-icon" aria-hidden="true">
                <ShieldCheck size={20} />
              </div>
              <div className="brand-texts">
                <div className="brand-title">بوابة الحسم الإداري والشرعي</div>
                <div className="brand-sub">برنامج الإقامات السعودية للأتراك</div>
              </div>
            </div>

            <div className="header-actions">
              <button
                type="button"
                className="icon-pill-btn"
                onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
                aria-label="تبديل الوضع الليلي"
              >
                {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
              </button>
              <div className="save-status-pill" aria-live="polite">
                <Cloud size={12} />
                <span>{statusLabel}</span>
              </div>
            </div>
          </div>
        </header>

        <main className="app-main">
          {remoteToast && <div className="sync-toast">{remoteToast}</div>}

          <section className="boss-hero">
            <div className="hero-badge" style={{ marginBottom: 8 }}>
              <Sparkles size={12} />
              <span>لوحة اتخاذ القرار السريعة</span>
            </div>
            <h1 className="hero-title" style={{ fontSize: '1.1rem', marginBottom: 4 }}>
              حسم الأسئلة الجوهرية للحاج التركي
            </h1>
            <div className="progress-card">
              <div className="progress-row">
                <span>
                  المُعتمد: {answeredCount} / {BOSS_QUESTIONS.length} ({progressPct}%)
                </span>
                <span>
                  {criticalRemaining > 0
                    ? `${criticalRemaining} أولوية قصوى متبقية`
                    : 'حُسمت الأولويات القصوى ✓'}
                </span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${progressPct}%` }} />
              </div>
            </div>
          </section>

          {/* Hybrid Mode Switcher */}
          <div className="segment-control">
            <button
              type="button"
              className={`segment-btn ${viewMode === 'focus' ? 'active' : ''}`}
              onClick={() => setViewMode('focus')}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Square size={14} />
                <span>وضع التركيز (بند ببند)</span>
              </span>
            </button>
            <button
              type="button"
              className={`segment-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <LayoutList size={14} />
                <span>كل البنود ({visibleQuestions.length})</span>
              </span>
            </button>
          </div>

          {/* Importance & Category Filters */}
          <div className="pillar-tabs" role="tablist">
            {BOSS_IMPORTANCE_LEVELS.map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                className={`pillar-tab ${activeImportance === lvl.id ? 'active' : ''}`}
                onClick={() => {
                  setActiveImportance(lvl.id);
                  setFocusIdx(0);
                  logBossActivity({
                    eventType: 'category_filter',
                    detail: `Importance: ${lvl.id} (${lvl.label})`,
                  }).catch(() => {});
                }}
              >
                {lvl.label}
              </button>
            ))}
          </div>

          <div className="pillar-tabs" role="tablist">
            {BOSS_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`pillar-tab ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setFocusIdx(0);
                  logBossActivity({
                    eventType: 'category_filter',
                    detail: `Category: ${cat.id} (${cat.label})`,
                  }).catch(() => {});
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {viewMode === 'focus' && visibleQuestions.length > 0 && (
            <div className="step-dots-rail" aria-label="الانتقال السريع بين البنود">
              {visibleQuestions.map((q, idx) => {
                const done = isQuestionComplete(q);
                return (
                  <button
                    key={q.id}
                    type="button"
                    className={`step-chip ${idx === safeFocusIdx ? 'active' : ''} ${
                      done ? 'done' : ''
                    } ${q.importance === 'critical' ? 'critical' : ''}`}
                    onClick={() => setFocusIdx(idx)}
                  >
                    {done ? '✓' : q.number}
                  </button>
                );
              })}
            </div>
          )}

          {visibleQuestions.length === 0 ? (
            <div className="card-compact" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
              لا توجد بنود مطابقة للتصفية الحالية.
            </div>
          ) : viewMode === 'focus' ? (
            focusedQuestion && renderQuestionCard(focusedQuestion, true)
          ) : (
            visibleQuestions.map((q) => renderQuestionCard(q, false))
          )}
        </main>

        <footer className="boss-footer-bar">
          <a
            href="./"
            className="secondary-btn"
            style={{ textDecoration: 'none', whiteSpace: 'nowrap' }}
          >
            <FileText size={15} />
            <span>التطبيق</span>
          </a>

          <button type="button" className="primary-btn" onClick={handleOpenExport}>
            <ClipboardCheck size={16} />
            <span>
              اعتماد وإرسال ({answeredCount}/{BOSS_QUESTIONS.length})
            </span>
          </button>
        </footer>

        {/* Export Bottom Sheet */}
        <BottomSheet
          open={showExportSheet}
          onClose={() => setShowExportSheet(false)}
          title="ملخص القرارات المحفوظة في النظام"
          closeLabel="إغلاق"
        >
          <div className="summary-box">{formattedReport}</div>
          <div className="action-grid">
            <button type="button" className="primary-btn" onClick={handleShareWhatsApp}>
              <Send size={15} />
              <span>إرسال عبر واتساب</span>
            </button>
            <button type="button" className="secondary-btn" onClick={handleCopyReport}>
              <Copy size={15} />
              <span>{copied ? 'تم النسخ ✓' : 'نسخ التقرير'}</span>
            </button>
            <button type="button" className="secondary-btn" onClick={handleDownloadJson}>
              <Download size={15} />
              <span>تحميل JSON</span>
            </button>
            <button type="button" className="secondary-btn" onClick={() => window.print()}>
              <Printer size={15} />
              <span>طباعة / PDF</span>
            </button>
          </div>
          <button
            type="button"
            className="secondary-btn"
            onClick={() => setShowResetConfirm(true)}
            style={{ width: '100%', marginTop: 10, color: 'var(--accent-danger)' }}
          >
            <RotateCcw size={15} />
            <span>إعادة ضبط القرارات الحالية (مع حفظ السجل)</span>
          </button>
        </BottomSheet>

        {/* 2-Step Safe Reset Confirmation Sheet */}
        <BottomSheet
          open={showResetConfirm}
          onClose={() => setShowResetConfirm(false)}
          title="تأكيد إعادة الضبط"
          closeLabel="إلغاء"
        >
          <p className="qa-answer-text" style={{ marginBottom: 14 }}>
            سيتم مسح الاختيارات الحالية من الشاشة فقط، مع بقاء سجل التاريخ والتدقيق محفوظًا بالكامل
            في النظام السحابي. هل أنت متأكد؟
          </p>
          <div className="action-grid">
            <button
              type="button"
              className="secondary-btn"
              onClick={() => setShowResetConfirm(false)}
            >
              تراجع
            </button>
            <button
              type="button"
              className="primary-btn"
              style={{ background: '#9b1c1c', color: '#ffffff' }}
              onClick={handleConfirmReset}
            >
              نعم، إعادة ضبط
            </button>
          </div>
        </BottomSheet>
      </div>
    </div>
  );
}
