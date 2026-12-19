import { Bookmark, CheckSquare, Square } from 'lucide-react';
import { PREP_CHECKLIST } from '../data/glossaryAndRoute';
import { GUIDED_QUESTIONS } from '../data/guidedQuestions';
import { BottomSheet } from './BottomSheet';

const COPY = {
  tr: {
    title: 'Kişisel Hazırlık Listem & Favoriler',
    prepHeading: 'Onaylı Hazırlık Kontrol Listesi',
    favHeading: 'Kaydettiğim Sorular',
    noFav: 'Henüz favori soru kaydetmediniz. Herhangi bir sorunun cevabını açıp yıldızlayabilirsiniz.',
    close: 'Kapat',
  },
  ar: {
    title: 'قائمة الاستعداد والمفضلة',
    prepHeading: 'قائمة التجهيز المعتمدة',
    favHeading: 'الأسئلة المحفوظة',
    noFav: 'لم تحفظ أي سؤال بعد. افتح أي إجابة واضغط علامة الحفظ.',
    close: 'إغلاق',
  },
  en: {
    title: 'My Checklist & Saved Q&As',
    prepHeading: 'Approved Preparation Checklist',
    favHeading: 'Bookmarked Questions',
    noFav: 'No saved questions yet. Open any answer and tap the bookmark icon.',
    close: 'Close',
  },
};

export function ChecklistSheet({
  open,
  onClose,
  lang,
  checkedPrep,
  onTogglePrep,
  bookmarks,
  onSelectQuestion,
}) {
  const c = COPY[lang];
  const savedQuestions = GUIDED_QUESTIONS.filter((q) => bookmarks.includes(q.id));

  return (
    <BottomSheet open={open} onClose={onClose} title={c.title} closeLabel={c.close}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div>
          <div className="group-label">{c.prepHeading}</div>
          <div className="chip-list">
            {PREP_CHECKLIST.map((item) => {
              const done = checkedPrep.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  className="toggle-check-row"
                  onClick={() => onTogglePrep(item.id)}
                  style={{
                    textAlign: 'start',
                    justifyContent: 'flex-start',
                    borderColor: done ? 'var(--bg-emerald)' : undefined,
                  }}
                >
                  {done ? (
                    <CheckSquare size={18} color="var(--bg-emerald)" style={{ flexShrink: 0 }} />
                  ) : (
                    <Square size={18} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                  )}
                  <span style={{ textDecoration: done ? 'line-through' : 'none', opacity: done ? 0.72 : 1 }}>
                    {item.text[lang]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="group-block" style={{ marginTop: 0 }}>
          <div className="group-label">
            <Bookmark size={14} />
            <span>
              {c.favHeading} ({savedQuestions.length})
            </span>
          </div>
          {savedQuestions.length === 0 ? (
            <p className="section-subtitle">{c.noFav}</p>
          ) : (
            <div className="qa-list">
              {savedQuestions.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  className="qa-question-btn"
                  onClick={() => {
                    onClose();
                    onSelectQuestion(q);
                  }}
                >
                  <div className="qa-question-text">{q.question[lang]}</div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </BottomSheet>
  );
}
