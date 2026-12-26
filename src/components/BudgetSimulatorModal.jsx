import { useMemo, useState } from 'react';
import { Calculator, Printer, X } from 'lucide-react';

const RATES = { USD: 1, SAR: 3.75, TRY: 36.5 };
const PATHWAYS = {
  standard: {
    baseUsd: 9450,
    renewalUsd: 3200,
    label: { tr: 'Temel Yol (59 Yaş Altı)', ar: 'المسار الأساسي (حتى 59 عاماً)', en: 'Standard Track (Under 59)' },
  },
  investment: {
    baseUsd: 16500,
    renewalUsd: 4200,
    label: { tr: 'Yatırım Yolu (60+ / Kefilsiz)', ar: 'مسار الاستثمار (60+ / بدون كفيل)', en: 'Investment Track (60+)' },
  },
  family: {
    baseUsd: 7800,
    renewalUsd: 2600,
    label: { tr: 'Aile / İstikdam Yolu', ar: 'مسار العائلة / الاستقدام', en: 'Family Sponsorship Track' },
  },
};

const LABELS = {
  tr: {
    fab: 'Bütçe Hesapla',
    title: 'Çoklu Para Birimi Maliyet & Aile Bütçe Simülatörü',
    pathway: 'Program Yolu',
    people: 'Kişi Sayısı',
    currency: 'Para Birimi',
    year1: '1. Yıl Tahmini Toplam',
    perPerson: 'Kişi Başı Ortalama',
    renewal: 'Sonraki Yıl Tahmini Yenileme',
    print: 'Özeti Yazdır',
    note: 'Tutarlar planlama amaçlı göstergesel tahminlerdir; güncel resmi kur ve şartlara göre değişiklik gösterebilir.',
  },
  ar: {
    fab: 'حاسبة التكلفة',
    title: 'محاكي الميزانية متعدد العملات وتكلفة العائلة',
    pathway: 'مسار البرنامج',
    people: 'عدد الأفراد',
    currency: 'العملة',
    year1: 'إجمالي السنة الأولى التقديري',
    perPerson: 'متوسط الفرد الواحد',
    renewal: 'تقدير التجديد السنوي اللاحق',
    print: 'طباعة الملخص',
    note: 'الأرقام تقديرية لأغراض التخطيط وقد تختلف حسب سعر الصرف والشروط الرسمية المحدثة.',
  },
  en: {
    fab: 'Cost Simulator',
    title: 'Multi-Currency Budget & Family Cost Simulator',
    pathway: 'Program Pathway',
    people: 'Applicants',
    currency: 'Currency',
    year1: 'Estimated Year-1 Total',
    perPerson: 'Average per Applicant',
    renewal: 'Estimated Annual Renewal',
    print: 'Print Summary',
    note: 'Figures are indicative planning estimates and subject to official exchange rates and program updates.',
  },
};

export function BudgetSimulatorModal({ lang = 'tr' }) {
  const [open, setOpen] = useState(false);
  const [pathway, setPathway] = useState('standard');
  const [people, setPeople] = useState(1);
  const [currency, setCurrency] = useState('USD');

  const t = LABELS[lang] || LABELS.tr;
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  const calc = useMemo(() => {
    const p = PATHWAYS[pathway];
    const extraDiscount = people > 1 ? 0.94 : 1.0;
    const totalUsd = Math.round(p.baseUsd * people * extraDiscount);
    const renewalUsd = Math.round(p.renewalUsd * people);
    const rate = RATES[currency] || 1;
    const sym = currency === 'USD' ? '$' : currency === 'SAR' ? 'SAR ' : '₺';
    const fmt = (usd) => `${sym}${Math.round(usd * rate).toLocaleString('en-US')}`;
    return {
      total: fmt(totalUsd),
      perPerson: fmt(Math.round(totalUsd / people)),
      renewal: fmt(renewalUsd),
    };
  }, [pathway, people, currency]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t.fab}
        style={{
          position: 'fixed',
          bottom: '82px',
          insetInlineEnd: '16px',
          zIndex: 60,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '7px',
          padding: '10px 15px',
          borderRadius: '999px',
          border: '1px solid rgba(255,255,255,0.2)',
          background: 'linear-gradient(135deg, #0b3b2e, #0f766e)',
          color: '#fff',
          fontWeight: 700,
          fontSize: '13px',
          boxShadow: '0 10px 26px rgba(0,0,0,0.28)',
          cursor: 'pointer',
        }}
      >
        <Calculator size={16} />
        <span>{t.fab}</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          dir={dir}
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 90,
            background: 'rgba(6, 18, 14, 0.72)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
        >
          <div
            style={{
              width: 'min(540px, 95vw)',
              borderRadius: '20px',
              background: '#0f1f1a',
              color: '#f8fafc',
              border: '1px solid rgba(52, 211, 153, 0.3)',
              padding: '22px',
              boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <h3 style={{ margin: 0, fontSize: '16px' }}>{t.title}</h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                style={{ background: 'transparent', border: 'none', color: '#cbd5e1', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ display: 'grid', gap: '12px' }}>
              <label style={{ fontSize: '12px', color: '#94a3b8' }}>
                {t.pathway}
                <select
                  value={pathway}
                  onChange={(e) => setPathway(e.target.value)}
                  style={{
                    width: '100%',
                    marginTop: '4px',
                    padding: '9px',
                    borderRadius: '10px',
                    background: '#07110e',
                    color: '#fff',
                    border: '1px solid rgba(148,163,184,0.3)',
                  }}
                >
                  {Object.entries(PATHWAYS).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v.label[lang] || v.label.en}
                    </option>
                  ))}
                </select>
              </label>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <label style={{ fontSize: '12px', color: '#94a3b8' }}>
                  {t.people}: <strong style={{ color: '#34d399' }}>{people}</strong>
                  <input
                    type="range"
                    min={1}
                    max={6}
                    value={people}
                    onChange={(e) => setPeople(Number(e.target.value))}
                    style={{ width: '100%', marginTop: '8px', accentColor: '#10b981' }}
                  />
                </label>

                <label style={{ fontSize: '12px', color: '#94a3b8' }}>
                  {t.currency}
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    style={{
                      width: '100%',
                      marginTop: '4px',
                      padding: '9px',
                      borderRadius: '10px',
                      background: '#07110e',
                      color: '#fff',
                      border: '1px solid rgba(148,163,184,0.3)',
                    }}
                  >
                    <option value="USD">USD ($)</option>
                    <option value="TRY">TRY (₺)</option>
                    <option value="SAR">SAR (﷼)</option>
                  </select>
                </label>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(145px,1fr))', gap: '8px', marginTop: '6px' }}>
                <div style={{ background: 'rgba(16,185,129,0.14)', padding: '12px', borderRadius: '12px' }}>
                  <div style={{ fontSize: '11px', color: '#a7f3d0' }}>{t.year1}</div>
                  <strong style={{ fontSize: '19px', color: '#fff' }}>{calc.total}</strong>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.06)', padding: '12px', borderRadius: '12px' }}>
                  <div style={{ fontSize: '11px', color: '#94a3b8' }}>{t.perPerson}</div>
                  <strong style={{ fontSize: '18px', color: '#34d399' }}>{calc.perPerson}</strong>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.06)', padding: '12px', borderRadius: '12px' }}>
                  <div style={{ fontSize: '11px', color: '#94a3b8' }}>{t.renewal}</div>
                  <strong style={{ fontSize: '18px', color: '#f8fafc' }}>{calc.renewal}</strong>
                </div>
              </div>

              <p style={{ fontSize: '11px', color: '#94a3b8', margin: '4px 0' }}>{t.note}</p>

              <button
                type="button"
                onClick={() => window.print()}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '7px',
                  padding: '10px 16px',
                  borderRadius: '10px',
                  border: 'none',
                  background: '#10b981',
                  color: '#042f2e',
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                <Printer size={15} /> {t.print}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
