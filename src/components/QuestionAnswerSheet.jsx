import { ArrowRight, Bookmark, CheckCircle2, Sparkles } from 'lucide-react';
import { GUIDED_QUESTIONS, QA_SECTION_LABELS } from '../data/guidedQuestions';
import { BottomSheet } from './BottomSheet';

const SAVE_LABELS = {
  tr: { save: 'Favoriye Ekle', saved: 'Kaydedildi' },
  ar: { save: 'حفظ في المفضلة', saved: 'تم الحفظ' },
  en: { save: 'Save Question', saved: 'Saved' },
};

export function QuestionAnswerSheet({
  question,
  currentTab,
  lang,
  isBookmarked,
  onToggleBookmark,
  onClose,
  onSelectQuestion,
  onNavigateTab,
}) {
  const labels = QA_SECTION_LABELS[lang];
  const sl = SAVE_LABELS[lang];
  const followUps = question
    ? (question.nextIds || [])
        .map((id) => GUIDED_QUESTIONS.find((item) => item.id === id))
        .filter(Boolean)
    : [];

  return (
    <BottomSheet
      open={Boolean(question)}
      onClose={onClose}
      title={question ? question.question[lang] : ''}
      badge={
        question ? (
          <span className={`qa-badge ${question.relevance}`} style={{ marginBottom: 6 }}>
            <Sparkles size={11} />
            <span>{question.relevanceLabel[lang]}</span>
          </span>
        ) : null
      }
      closeLabel={labels.closeAnswer}
    >
      {question && (
        <>
          <div className="qa-answer-box">
            <CheckCircle2
              size={18}
              color="var(--bg-emerald)"
              style={{ flexShrink: 0, marginTop: 2 }}
            />
            <p className="qa-answer-text">{question.answer[lang]}</p>
          </div>

          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <button
              type="button"
              className="secondary-btn"
              style={{ flex: 1 }}
              onClick={() => onToggleBookmark(question.id)}
            >
              <Bookmark
                size={15}
                fill={isBookmarked ? 'var(--bg-emerald)' : 'none'}
                color="var(--bg-emerald)"
              />
              <span>{isBookmarked ? sl.saved : sl.save}</span>
            </button>

            {question.targetTab && question.targetTab !== currentTab && (
              <button
                type="button"
                className="primary-btn"
                style={{ flex: 1.4 }}
                onClick={() => {
                  onNavigateTab(question.targetTab);
                  onClose();
                }}
              >
                <span>{question.targetLabel[lang]}</span>
                <ArrowRight size={15} className="qa-arrow" />
              </button>
            )}
          </div>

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
                      <ArrowRight size={14} className="qa-arrow" />
                    </div>
                    <div className="qa-question-text">{nextQ.question[lang]}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </BottomSheet>
  );
}
