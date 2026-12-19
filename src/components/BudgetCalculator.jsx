import { Calculator, Check } from 'lucide-react';
import { useState } from 'react';

const CALC_TEXT = {
  tr: {
    title: 'Aile & Grup Bütçe Hesaplayıcı',
    subtitle: 'Yalnızca onaylı sabit fiyatlarla hesaplanır (gizli tahmin eklenmez)',
    trackMain: 'Temel (9.450$)',
    trackInvest: 'Yatırım (16.500$+)',
    peopleLabel: 'Kişi Sayısı',
    hotelOpt: 'Gruplar için otel yükseltmesi',
    visaOpt: '1. yıl çoklu çıkış-dönüş vizesi',
    agreementTag: '+ Anlaşmaya Bağlı',
    familyNote23:
      'Sıdkı Caddesi’nde 2 veya 3 kişilik aileler hiçbir oda farkı olmadan aynı dairede kalır.',
    familyNote4: 'Sıdkı Caddesi’nde standart 4 kişilik daire düzeni uygulanır.',
    investNote: 'Başlangıç tutarıdır; nihai plan bağımsız olarak belirlenir.',
    totalLabel: 'Tahmini Toplam (1. Yıl)',
  },
  ar: {
    title: 'حاسبة تكلفة العائلة والمجموعة',
    subtitle: 'تحسب بالأرقام المعتمدة فقط دون أي تقديرات غير مؤكدة',
    trackMain: 'الأساسي (9,450$)',
    trackInvest: 'الاستثماري (+16,500$)',
    peopleLabel: 'عدد الأشخاص',
    hotelOpt: 'ترقية لفنادق للمجموعات',
    visaOpt: 'تأشيرة خروج وعودة متعددة للسنة 1',
    agreementTag: '+ حسب الاتفاق',
    familyNote23:
      'في شقق شارع صدقي تسكن العائلات الثنائية أو الثلاثية بنفس الشقة دون أي فرق في السعر.',
    familyNote4: 'شقق شارع صدقي هي رباعية الأصل ومجهزة بالكامل.',
    investNote: 'مبلغ مبدئي؛ تُحدد الخطة المستقلة والمرنة حسب الحالة.',
    totalLabel: 'الإجمالي المعتمد (السنة 1)',
  },
  en: {
    title: 'Family & Group Budget Calculator',
    subtitle: 'Uses approved figures only (no unverified estimates)',
    trackMain: 'Main ($9,450)',
    trackInvest: 'Investment ($16,500+)',
    peopleLabel: 'Number of Travelers',
    hotelOpt: 'Group hotel upgrade',
    visaOpt: 'Year-1 multiple exit/re-entry visa',
    agreementTag: '+ Upon Agreement',
    familyNote23:
      'On Sidqi Street, 2- or 3-person families share the same apartment at zero extra room fee.',
    familyNote4: 'Standard quad-base apartment setup on Sidqi Street.',
    investNote: 'Starting amount; final flexible plan is determined independently.',
    totalLabel: 'Approved Total (Year 1)',
  },
};

export function BudgetCalculator({ lang }) {
  const [track, setTrack] = useState('main');
  const [count, setCount] = useState(2);
  const [wantHotel, setWantHotel] = useState(false);
  const [wantMultiVisa, setWantMultiVisa] = useState(false);

  const t = CALC_TEXT[lang];
  const unitPrice = track === 'main' ? 9450 : 16500;
  const total = unitPrice * count;
  const formatted = new Intl.NumberFormat('en-US').format(total);
  const hasExtras = wantHotel || wantMultiVisa;

  return (
    <section className="card">
      <div className="section-head" style={{ marginBottom: 10 }}>
        <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.98rem' }}>
          <Calculator size={17} color="var(--bg-emerald)" />
          <span>{t.title}</span>
        </h2>
        <p className="section-subtitle">{t.subtitle}</p>
      </div>

      <div className="segment-control">
        <button
          type="button"
          className={`segment-btn ${track === 'main' ? 'active' : ''}`}
          onClick={() => setTrack('main')}
        >
          {t.trackMain}
        </button>
        <button
          type="button"
          className={`segment-btn ${track === 'invest' ? 'active' : ''}`}
          onClick={() => setTrack('invest')}
        >
          {t.trackInvest}
        </button>
      </div>

      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', marginTop: 10 }}>
        {t.peopleLabel}
      </div>
      <div className="calc-stepper-row">
        {[1, 2, 3, 4].map((n) => (
          <button
            key={n}
            type="button"
            className={`calc-count-btn ${count === n ? 'active' : ''}`}
            onClick={() => setCount(n)}
          >
            {n}
          </button>
        ))}
      </div>

      <div className="chip-list">
        <label className="toggle-check-row">
          <span>{t.hotelOpt}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span className="track-badge gold" style={{ marginBottom: 0 }}>
              {t.agreementTag}
            </span>
            <input
              type="checkbox"
              checked={wantHotel}
              onChange={(e) => setWantHotel(e.target.checked)}
              style={{ width: 18, height: 18, accentColor: 'var(--bg-emerald)' }}
            />
          </span>
        </label>

        <label className="toggle-check-row">
          <span>{t.visaOpt}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span className="track-badge gold" style={{ marginBottom: 0 }}>
              {t.agreementTag}
            </span>
            <input
              type="checkbox"
              checked={wantMultiVisa}
              onChange={(e) => setWantMultiVisa(e.target.checked)}
              style={{ width: 18, height: 18, accentColor: 'var(--bg-emerald)' }}
            />
          </span>
        </label>
      </div>

      <div className="calc-total-box">
        <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
          {t.totalLabel}
        </div>
        <div className="calc-total-amount">
          ${formatted}
          {track === 'invest' ? '+' : ''}
          {hasExtras ? ` ${t.agreementTag}` : ''}
        </div>
        <div className="bullet-item" style={{ marginTop: 6, fontSize: '0.76rem' }}>
          <Check size={14} className="bullet-icon" />
          <span>
            {track === 'invest'
              ? t.investNote
              : count === 2 || count === 3
              ? t.familyNote23
              : t.familyNote4}
          </span>
        </div>
      </div>
    </section>
  );
}
