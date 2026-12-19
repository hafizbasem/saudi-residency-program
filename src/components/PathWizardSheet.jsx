import { CheckCircle2, Copy, ImageDown, RotateCcw, Share2 } from 'lucide-react';
import { useState } from 'react';
import { PROGRAM_DATA } from '../data/programContent';
import { copyTextSafely } from '../lib/searchAndPrefs';
import { generateSummaryCardBlob } from '../lib/shareCardCanvas';
import { BottomSheet } from './BottomSheet';

const WIZARD_COPY = {
  tr: {
    title: '3 Dokunuşla Bana Özel Yol',
    q1: '1. Yaş Grubunuz',
    q1Opts: [
      { id: 'u59', label: '59 ve altı' },
      { id: 'o60', label: '60 yaş üstü' },
    ],
    q2: '2. Katılım Şekli',
    q2Opts: [
      { id: 'soloM', label: 'Tek Erkek' },
      { id: 'soloF', label: 'Tek Bayan' },
      { id: 'family', label: 'Aile / Grup' },
    ],
    q3: '3. Önceliğiniz',
    q3Opts: [
      { id: 'standard', label: 'Sabit Bütçe (9.450$)' },
      { id: 'nosponsor', label: 'Kefilsiz Giriş' },
      { id: 'viaChild', label: 'Evlat Üzerinden' },
    ],
    resultHeading: 'Size Uygun Onaylı Yol',
    sharePng: 'PNG Kart İndir / Paylaş',
    copyText: 'Özeti Kopyala',
    copied: 'Kopyalandı ✓',
    reset: 'Yeniden Seç',
    close: 'Kapat',
  },
  ar: {
    title: 'مسارك المناسب بـ 3 نقرات',
    q1: '1. الفئة العمرية',
    q1Opts: [
      { id: 'u59', label: '59 سنة أو أقل' },
      { id: 'o60', label: 'فوق 60 سنة' },
    ],
    q2: '2. طريقة المشاركة',
    q2Opts: [
      { id: 'soloM', label: 'رجل منفرد' },
      { id: 'soloF', label: 'امرأة منفردة' },
      { id: 'family', label: 'عائلة / مجموعة' },
    ],
    q3: '3. أولويتك الأساسية',
    q3Opts: [
      { id: 'standard', label: 'سعر ثابت (9,450$)' },
      { id: 'nosponsor', label: 'بدون كفيل' },
      { id: 'viaChild', label: 'عبر الأبناء' },
    ],
    resultHeading: 'المسار المعتمد الأنسب لك',
    sharePng: 'تحميل / مشاركة بطاقة PNG',
    copyText: 'نسخ الملخص',
    copied: 'تم النسخ ✓',
    reset: 'إعادة الاختيار',
    close: 'إغلاق',
  },
  en: {
    title: 'Your Path in 3 Taps',
    q1: '1. Age Group',
    q1Opts: [
      { id: 'u59', label: '59 or under' },
      { id: 'o60', label: 'Over 60' },
    ],
    q2: '2. Travel Setup',
    q2Opts: [
      { id: 'soloM', label: 'Solo Man' },
      { id: 'soloF', label: 'Solo Woman' },
      { id: 'family', label: 'Family / Group' },
    ],
    q3: '3. Main Priority',
    q3Opts: [
      { id: 'standard', label: 'Fixed $9,450' },
      { id: 'nosponsor', label: 'No Sponsor' },
      { id: 'viaChild', label: 'Via Son/Daughter' },
    ],
    resultHeading: 'Recommended Approved Path',
    sharePng: 'Save / Share PNG Card',
    copyText: 'Copy Summary',
    copied: 'Copied ✓',
    reset: 'Start Over',
    close: 'Close',
  },
};

export function PathWizardSheet({ open, onClose, lang }) {
  const [age, setAge] = useState('u59');
  const [who, setWho] = useState('family');
  const [priority, setPriority] = useState('standard');
  const [copied, setCopied] = useState(false);
  const [busyPng, setBusyPng] = useState(false);

  const t = WIZARD_COPY[lang];

  // Determine exact approved path
  let recommended = 'main';
  if (priority === 'viaChild') {
    recommended = 'family';
  } else if (age === 'o60' || priority === 'nosponsor') {
    recommended = 'invest';
  }

  const result = (() => {
    if (recommended === 'invest') {
      return {
        badge:
          lang === 'ar'
            ? 'المسار الاستثماري (2-أ)'
            : lang === 'en'
            ? 'Investment Track (2-A)'
            : 'Yatırım Yolu (2-A)',
        price: PROGRAM_DATA.seniorTracks.investment.price[lang],
        bullets: PROGRAM_DATA.seniorTracks.investment.points.map((p) => p[lang]),
      };
    }
    if (recommended === 'family') {
      return {
        badge:
          lang === 'ar'
            ? 'المسار العائلي (2-ب)'
            : lang === 'en'
            ? 'Family Track (2-B)'
            : 'Aile Yolu (2-B)',
        price:
          lang === 'ar'
            ? 'يُحدد عند الاتفاق'
            : lang === 'en'
            ? 'Confirmed upon agreement'
            : 'Görüşmede / anlaşmada netleşir',
        bullets: PROGRAM_DATA.seniorTracks.family.points.map((p) => p[lang]),
      };
    }
    return {
      badge:
        lang === 'ar'
          ? 'المسار الأساسي (1)'
          : lang === 'en'
          ? 'Main Track (1)'
          : 'Temel Program (1)',
      price: PROGRAM_DATA.meta.mainPrice[lang],
      bullets: [
        PROGRAM_DATA.mainTrack.groups.visa[0][lang],
        ...(who === 'soloF' ? [PROGRAM_DATA.mainTrack.groups.visa[1][lang]] : []),
        PROGRAM_DATA.mainTrack.groups.visa[2][lang],
        PROGRAM_DATA.mainTrack.groups.travel[4][lang],
        PROGRAM_DATA.mainTrack.groups.hajj[0][lang],
        PROGRAM_DATA.mainTrack.groups.control[0][lang],
        PROGRAM_DATA.mainTrack.groups.control[1][lang],
      ],
    };
  })();

  const shareText = [
    PROGRAM_DATA.meta.title[lang],
    `${result.badge} — ${result.price}`,
    '',
    ...result.bullets.map((b) => `• ${b}`),
  ].join('\n');

  const handleCopy = async () => {
    try {
      await copyTextSafely(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handlePngShare = async () => {
    setBusyPng(true);
    try {
      const blob = await generateSummaryCardBlob({
        lang,
        title: PROGRAM_DATA.meta.title[lang],
        trackLabel: result.badge,
        priceLabel: result.price,
        bullets: result.bullets,
      });
      const file = new File([blob], `program-summary-${lang}.png`, {
        type: 'image/png',
      });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: PROGRAM_DATA.meta.title[lang],
        });
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `program-summary-${lang}.png`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      // ignore cancel/error
    } finally {
      setBusyPng(false);
    }
  };

  return (
    <BottomSheet open={open} onClose={onClose} title={t.title} closeLabel={t.close}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div>
          <div className="group-label">{t.q1}</div>
          <div className="segment-control">
            {t.q1Opts.map((o) => (
              <button
                key={o.id}
                type="button"
                className={`segment-btn ${age === o.id ? 'active' : ''}`}
                onClick={() => setAge(o.id)}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="group-label">{t.q2}</div>
          <div className="explainer-tabs">
            {t.q2Opts.map((o) => (
              <button
                key={o.id}
                type="button"
                className={`explainer-tab ${who === o.id ? 'active' : ''}`}
                onClick={() => setWho(o.id)}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="group-label">{t.q3}</div>
          <div className="explainer-tabs">
            {t.q3Opts.map((o) => (
              <button
                key={o.id}
                type="button"
                className={`explainer-tab ${priority === o.id ? 'active' : ''}`}
                onClick={() => setPriority(o.id)}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>

        <div className="card" style={{ background: 'var(--bg-emerald-soft)', borderColor: 'var(--border-strong)' }}>
          <span className="track-badge gold">{t.resultHeading}</span>
          <div style={{ fontSize: '1.02rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            {result.badge}
          </div>
          <div style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--bg-emerald)', margin: '4px 0 10px' }}>
            {result.price}
          </div>
          <div className="chip-list">
            {result.bullets.map((b, idx) => (
              <div key={idx} className="bullet-item">
                <CheckCircle2 size={15} className="bullet-icon" />
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <button type="button" className="primary-btn" onClick={handlePngShare} disabled={busyPng}>
            {navigator.share ? <Share2 size={15} /> : <ImageDown size={15} />}
            <span>{busyPng ? '...' : t.sharePng}</span>
          </button>
          <button type="button" className="secondary-btn" onClick={handleCopy}>
            <Copy size={15} />
            <span>{copied ? t.copied : t.copyText}</span>
          </button>
        </div>

        <button
          type="button"
          className="secondary-btn"
          onClick={() => {
            setAge('u59');
            setWho('family');
            setPriority('standard');
          }}
        >
          <RotateCcw size={14} />
          <span>{t.reset}</span>
        </button>
      </div>
    </BottomSheet>
  );
}
