export async function generateSummaryCardBlob({
  lang,
  title,
  trackLabel,
  priceLabel,
  bullets,
}) {
  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas not supported');

  const isRtl = lang === 'ar';
  ctx.direction = isRtl ? 'rtl' : 'ltr';
  const fontStack = isRtl
    ? '"IBM Plex Sans Arabic", Tahoma, Arial, sans-serif'
    : '"Plus Jakarta Sans", -apple-system, Segoe UI, Arial, sans-serif';

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, '#093226');
  grad.addColorStop(0.55, '#0f4737');
  grad.addColorStop(1, '#175e4a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Decorative subtle gold glow
  const glow = ctx.createRadialGradient(width * 0.85, height * 0.12, 30, width * 0.85, height * 0.12, 380);
  glow.addColorStop(0, 'rgba(224, 184, 92, 0.25)');
  glow.addColorStop(1, 'rgba(224, 184, 92, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Inner frame
  ctx.strokeStyle = 'rgba(242, 207, 126, 0.35)';
  ctx.lineWidth = 4;
  ctx.strokeRect(48, 48, width - 96, height - 96);

  const padX = isRtl ? width - 96 : 96;
  ctx.textAlign = isRtl ? 'right' : 'left';

  // Eyebrow badge
  ctx.fillStyle = '#f8e4b5';
  ctx.font = `700 30px ${fontStack}`;
  const eyebrow =
    lang === 'ar'
      ? 'ملخص المسار المعتمد للمشاركة مع العائلة'
      : lang === 'en'
      ? 'Approved Path Summary — Share with Family'
      : 'Onaylı Yol Özeti — Aile Paylaşım Kartı';
  ctx.fillText(eyebrow, padX, 145);

  // Title
  ctx.fillStyle = '#ffffff';
  ctx.font = `800 54px ${fontStack}`;
  const wrapLines = (text, maxWidth) => {
    const words = text.split(' ');
    const lines = [];
    let current = '';
    for (const w of words) {
      const test = current ? `${current} ${w}` : w;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = w;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  };

  let cursorY = 235;
  wrapLines(title, width - 192).forEach((line) => {
    ctx.fillText(line, padX, cursorY);
    cursorY += 68;
  });

  // Track + Price Pill
  cursorY += 20;
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.fillRect(96, cursorY, width - 192, 136);
  ctx.strokeStyle = 'rgba(242, 207, 126, 0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(96, cursorY, width - 192, 136);

  ctx.fillStyle = '#f2cf7e';
  ctx.font = `700 32px ${fontStack}`;
  ctx.fillText(trackLabel, isRtl ? width - 132 : 132, cursorY + 52);

  ctx.fillStyle = '#ffffff';
  ctx.font = `800 44px ${fontStack}`;
  ctx.fillText(priceLabel, isRtl ? width - 132 : 132, cursorY + 108);

  cursorY += 200;

  // Bullets
  ctx.font = `600 31px ${fontStack}`;
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  for (const b of bullets.slice(0, 6)) {
    const bulletText = `• ${b}`;
    const lines = wrapLines(bulletText, width - 210);
    for (const line of lines) {
      if (cursorY > height - 150) break;
      ctx.fillText(line, padX, cursorY);
      cursorY += 46;
    }
    cursorY += 20;
  }

  // Footer note (no brand name / no phone per user rules)
  ctx.fillStyle = 'rgba(248, 228, 181, 0.8)';
  ctx.font = `600 24px ${fontStack}`;
  const footer =
    lang === 'ar'
      ? 'البيانات مستمدة من ملف المشروع المعتمد فقط • شركة في إسطنبول (الفاتح)'
      : lang === 'en'
      ? 'Data sourced strictly from approved project file • Istanbul (Fatih)'
      : 'Yalnızca onaylı proje dosyasındaki veriler • İstanbul (Fatih)';
  ctx.fillText(footer, padX, height - 92);

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('Could not generate PNG blob'));
    }, 'image/png');
  });
}
