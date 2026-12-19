import { BadgeCheck, ShieldCheck } from 'lucide-react';
import { useState } from 'react';

const PASS_TEXT = {
  tr: {
    label: 'Örnek Saha Statü Kartı',
    disclaimer: 'Bilgilendirme • Resmi Belge Değil',
    fields: [
      { k: 'Vize Türü', v: 'Daimi Çalışma Vizesi' },
      { k: 'İkamet Çıkışı', v: 'Mekke-i Mükerreme' },
      { k: 'Saha İzni', v: 'Nusuk Çalışma Kartı' },
      { k: 'Hesap Kontrolü', v: 'Pasaport, Absher & Qiwa Sende' },
    ],
  },
  ar: {
    label: 'بطاقة توضيح الوضع النظامي',
    disclaimer: 'للمعرفة فقط • ليست وثيقة رسمية',
    fields: [
      { k: 'نوع التأشيرة', v: 'تأشيرة عمل دائمة' },
      { k: 'جهة الإقامة', v: 'مكة المكرمة' },
      { k: 'التصريح الميداني', v: 'بطاقة نسك عمل + سديري' },
      { k: 'التحكم الكامل', v: 'الجواز وأبشر وقوى بيدك' },
    ],
  },
  en: {
    label: 'Sample Field Status Card',
    disclaimer: 'Info Preview • Not Official ID',
    fields: [
      { k: 'Visa Type', v: 'Permanent Work Visa' },
      { k: 'Residency Issued', v: 'Makkah Al-Mukarramah' },
      { k: 'Field Permit', v: 'Nusk Work Card + Vest' },
      { k: 'Account Control', v: 'Passport, Absher & Qiwa Yours' },
    ],
  },
};

export function WalletStatusPass({ lang }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const copy = PASS_TEXT[lang];

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 8, ry: px * 10 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div
      className="wallet-pass"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={{
        transform: `perspective(700px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
    >
      <div className="wallet-pass-top">
        <span className="wallet-pass-label">
          <ShieldCheck size={15} />
          <span>{copy.label}</span>
        </span>
        <span className="wallet-disclaimer">{copy.disclaimer}</span>
      </div>

      <div className="wallet-chip-grid">
        {copy.fields.map((f, idx) => (
          <div key={idx} className="wallet-field">
            <div className="wallet-field-k">{f.k}</div>
            <div className="wallet-field-v">
              <BadgeCheck
                size={12}
                color="#f2cf7e"
                style={{ verticalAlign: 'middle', marginInlineEnd: 4 }}
              />
              {f.v}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
