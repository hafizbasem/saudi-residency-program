import { ArrowRight, CheckCircle2, Sparkles, X } from 'lucide-react';
import { GUIDED_QUESTIONS, QA_SECTION_LABELS } from '../data/guidedQuestions';

export function QuestionAnswerSheet({
  question,
  currentTab,
  lang,
  onClose,
  onSelectQuestion,
  onNavigateTab,
}) {
  if (!question) return null;

  const labels = QA_SECTION_LABELS[lang];
  const followUps = (question.nextIds || [])
    .map((id) => GUIDED_QUESTIONS.find((item) => item.id === id))
    .filter(Boolean);

  return (
    <div
      className="sheet-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <div className="sheet-header">
          <div style={{ minWidth: 0 }}>
            <span className={`qa-badge ${question.relevance}`} style={{ marginBottom: 8 }}>
              <Sparkles size={11} />
              <span>{question.relevanceLabel[lang]}</span>
            </span>
            <h2 className="sheet-title">{question.question[lang]}</h2>
          </div>

          <button
            type="button"
            className="close-btn"
            onClick={onClose}
            aria-label={labels.closeAnswer}
          >
            <X size={16} />
          </button>
        </div>

        <div className="qa-answer-box">
          <CheckCircle2 size={18} color="var(--bg-emerald)" style={{ flexShrink: 0, marginTop: 2 }} />
          <p className="qa-answer-text">{question.answer[lang]}</p>
        </div>

        {question.targetTab && question.targetTab !== currentTab && (
          <button
            type="button"
            className="primary-btn"
            style={{ marginTop: 12 }}
            onClick={() => {
              onNavigateTab(question.targetTab);
              onClose();
            }}
          >
            <span>{question.targetLabel[lang]}</span>
            <ArrowRight size={16} className="qa-arrow" />
          </button>
        )}

        {followUps.length > 0 && (
          <div style={{ marginTop: 16 }}>
            <div className="group-label" style={{ marginBottom: 8 }}>
              <span>{labels.nextQuestionsTitle}</span>
            </div>
            <div className="qa-list">
              {followUps.map((nextQ) => (
                <button
                  key={nextQ.id}
                  type="button"
                  className="qa-question-btn"
                  onClick={() => onSelectQuestion(nextQ)}
                >
                  <div className="qa-btn-top">
                    <span className={`qa-badge ${nextQ.relevance}`}>
                      <span>{nextQ.relevanceLabel[lang]}</span>
                    </span>
                    <ArrowRight size={15} className="qa-arrow" />
                  </div>
                  <div className="qa-question-text">{nextQ.question[lang]}</div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
