import { ArrowRight, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { GLOSSARY_TERMS } from '../data/glossaryAndRoute';
import { GUIDED_QUESTIONS } from '../data/guidedQuestions';
import { PROGRAM_DATA } from '../data/programContent';
import { normalizeSearchText } from '../lib/searchAndPrefs';
import { BottomSheet } from './BottomSheet';

const SEARCH_COPY = {
  tr: {
    title: 'Anlık Akıllı Arama',
    placeholder: 'Örn: İkamet, Sıdkı, Arafat, Absher, Cebran, 9.450...',
    empty: 'Aramak istediğiniz kelimeyi yazın (Türkçe İ/ı ve Arapça uyumlu).',
    noResults: 'Sonuç bulunamadı. Farklı bir kelime deneyin.',
    close: 'Kapat',
    groups: {
      qa: 'Soru & Cevap',
      adv: 'Avantaj',
      timeline: 'Takvim',
      stay: 'Meşair & Konaklama',
      glossary: 'Terim Sözlüğü',
    },
  },
  ar: {
    title: 'بحث ذكي فوري',
    placeholder: 'مثال: إقامة، صدقي، عرفات، أبشر، جبران، 9,450...',
    empty: 'اكتب أي كلمة للبحث في كافة الأقسام (يدعم الهمزات والتاء المربوطة تلقائيًا).',
    noResults: 'لا توجد نتائج مطابقة.',
    close: 'إغلاق',
    groups: {
      qa: 'سؤال وجواب',
      adv: 'ميزة',
      timeline: 'الجدول الزمني',
      stay: 'المشاعر والسكن',
      glossary: 'قاموس المصطلحات',
    },
  },
  en: {
    title: 'Instant Smart Search',
    placeholder: 'e.g. Residency, Sidqi, Arafat, Absher, Jibran, $9,450...',
    empty: 'Type any keyword to search all guides, timeline, benefits, and glossary.',
    noResults: 'No matching results found.',
    close: 'Close',
    groups: {
      qa: 'Q&A',
      adv: 'Benefit',
      timeline: 'Timeline',
      stay: 'Stay & Masha’ir',
      glossary: 'Glossary',
    },
  },
};

export function GlobalSearchSheet({
  open,
  onClose,
  lang,
  onNavigateTab,
  onSelectQuestion,
  onSelectGlossaryTerm,
}) {
  const [query, setQuery] = useState('');
  const copy = SEARCH_COPY[lang];

  const results = useMemo(() => {
    const nq = normalizeSearchText(query, lang);
    if (!nq) return [];
    const hits = [];

    GUIDED_QUESTIONS.forEach((q) => {
      const hay = normalizeSearchText(`${q.question[lang]} ${q.answer[lang]}`, lang);
      if (hay.includes(nq)) {
        hits.push({
          id: `qa_${q.id}`,
          kind: copy.groups.qa,
          title: q.question[lang],
          snippet: q.answer[lang].slice(0, 110) + '...',
          action: () => {
            onClose();
            onSelectQuestion(q);
          },
        });
      }
    });

    PROGRAM_DATA.advantages.forEach((a) => {
      const hay = normalizeSearchText(`${a.title[lang]} ${a.body[lang]}`, lang);
      if (hay.includes(nq)) {
        hits.push({
          id: `adv_${a.id}`,
          kind: copy.groups.adv,
          title: `${a.id}. ${a.title[lang]}`,
          snippet: a.body[lang],
          action: () => {
            onClose();
            onNavigateTab('costs');
          },
        });
      }
    });

    PROGRAM_DATA.timeline.forEach((item) => {
      const hay = normalizeSearchText(
        `${item.stage[lang]} ${item.timing[lang]} ${item.description[lang]}`,
        lang
      );
      if (hay.includes(nq)) {
        hits.push({
          id: `tl_${item.step}`,
          kind: copy.groups.timeline,
          title: item.stage[lang],
          snippet: `${item.timing[lang]} — ${item.description[lang].slice(0, 95)}...`,
          action: () => {
            onClose();
            onNavigateTab('timeline');
          },
        });
      }
    });

    PROGRAM_DATA.stayDetails.forEach((s, idx) => {
      const hay = normalizeSearchText(`${s.label[lang]} ${s.text[lang]}`, lang);
      if (hay.includes(nq)) {
        hits.push({
          id: `st_${idx}`,
          kind: copy.groups.stay,
          title: s.label[lang],
          snippet: s.text[lang].slice(0, 115) + (s.text[lang].length > 115 ? '...' : ''),
          action: () => {
            onClose();
            onNavigateTab('stay');
          },
        });
      }
    });

    GLOSSARY_TERMS.forEach((g) => {
      const hay = normalizeSearchText(`${g.term[lang]} ${g.desc[lang]}`, lang);
      if (hay.includes(nq)) {
        hits.push({
          id: `gl_${g.id}`,
          kind: copy.groups.glossary,
          title: g.term[lang],
          snippet: g.desc[lang],
          action: () => {
            onClose();
            onSelectGlossaryTerm(g);
          },
        });
      }
    });

    return hits.slice(0, 20);
  }, [query, lang, copy.groups, onClose, onNavigateTab, onSelectQuestion, onSelectGlossaryTerm]);

  return (
    <BottomSheet open={open} onClose={onClose} title={copy.title} closeLabel={copy.close}>
      <div className="search-box" style={{ marginBottom: 12 }}>
        <Search size={16} />
        <input
          type="search"
          autoFocus
          className="search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={copy.placeholder}
        />
      </div>

      {!query.trim() ? (
        <p className="section-subtitle" style={{ textAlign: 'center', padding: '16px 6px' }}>
          {copy.empty}
        </p>
      ) : results.length === 0 ? (
        <p className="section-subtitle" style={{ textAlign: 'center', padding: '16px 6px' }}>
          {copy.noResults}
        </p>
      ) : (
        <div className="qa-list">
          {results.map((hit) => (
            <button
              key={hit.id}
              type="button"
              className="qa-question-btn"
              onClick={hit.action}
            >
              <div className="qa-btn-top">
                <span className="qa-badge direct">{hit.kind}</span>
                <ArrowRight size={14} className="qa-arrow" />
              </div>
              <div className="qa-question-text">{hit.title}</div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                {hit.snippet}
              </div>
            </button>
          ))}
        </div>
      )}
    </BottomSheet>
  );
}
