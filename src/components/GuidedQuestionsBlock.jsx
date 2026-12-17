import { ArrowRight, HelpCircle, Sparkles } from 'lucide-react';
import {
  GUIDED_QUESTIONS,
  PAGE_NEXT_STEP,
  QA_SECTION_LABELS,
} from '../data/guidedQuestions';

export function GuidedQuestionsBlock({
  pageId,
  lang,
  onSelectQuestion,
  onNavigateTab,
}) {
  const labels = QA_SECTION_LABELS[lang];
  const questions = GUIDED_QUESTIONS.filter((q) => q.page === pageId);
  const nextStep = PAGE_NEXT_STEP[pageId];

  return (
    <section className="guided-qa-section">
      <div className="section-head" style={{ marginBottom: 10 }}>
        <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <HelpCircle size={18} color="var(--bg-emerald)" />
          <span>{labels.title}</span>
        </h2>
        <p className="section-subtitle">{labels.subtitle}</p>
      </div>

      <div className="qa-list">
        {questions.map((q) => (
          <button
            key={q.id}
            type="button"
            className="qa-question-btn"
            onClick={() => onSelectQuestion(q)}
          >
            <div className="qa-btn-top">
              <span className={`qa-badge ${q.relevance}`}>
                <Sparkles size={11} />
                <span>{q.relevanceLabel[lang]}</span>
              </span>
              <ArrowRight size={15} className="qa-arrow" />
            </div>
            <div className="qa-question-text">{q.question[lang]}</div>
          </button>
        ))}
      </div>

      {nextStep && (
        <button
          type="button"
          className="primary-btn"
          style={{ marginTop: 12 }}
          onClick={() => onNavigateTab(nextStep.nextTab)}
        >
          <span>{nextStep.label[lang]}</span>
          <ArrowRight size={16} className="qa-arrow" />
        </button>
      )}
    </section>
  );
}
