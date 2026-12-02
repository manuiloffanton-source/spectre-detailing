import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = '/Users/antonmanuilov/Documents/work/для портфолио/spectre-detailing';
const ARTIFACTS = '/Users/antonmanuilov/.gemini/antigravity/brain/dcb523e5-89d2-49ac-a689-323db0656f0b';
const PEXELS = path.join(ROOT, 'assets-src', 'pexels');
const OUT_DIR = path.join(ROOT, 'public', 'media');

fs.mkdirSync(OUT_DIR, { recursive: true });

async function exportResponsive(name, baseBuffer, widths) {
  const meta = await sharp(baseBuffer).metadata();
  for (const width of widths) {
    const targetW = Math.min(width, meta.width || width);
    const pipe = sharp(baseBuffer).resize({
      width: targetW,
      withoutEnlargement: false,
      kernel: sharp.kernel.lanczos3,
    });

    await Promise.all([
      pipe.clone().avif({ quality: 62, effort: 4 }).toFile(path.join(OUT_DIR, `${name}-${width}w.avif`)),
      pipe.clone().webp({ quality: 82 }).toFile(path.join(OUT_DIR, `${name}-${width}w.webp`)),
      pipe.clone().jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(OUT_DIR, `${name}-${width}w.jpg`)),
    ]);
  }
  console.log(`Exported ${name}: widths [${widths.join(', ')}]`);
}

// Create physically plausible optical paint micro-swirls & wash-marring SVG overlay
// for the "Before" paint correction visualization (preserving identical brightness & exposure).
function createSwirlOverlaySvg(width, height) {
  let paths = '';

  // Concentric circular spiderwebbing micro-swirls clustered where linear studio lights hit curved lacquer
  const centers = [
    { cx: width * 0.28, cy: height * 0.44, rMax: width * 0.14, count: 14 },
    { cx: width * 0.56, cy: height * 0.41, rMax: width * 0.17, count: 18 },
    { cx: width * 0.72, cy: height * 0.54, rMax: width * 0.13, count: 12 },
    { cx: width * 0.41, cy: height * 0.63, rMax: width * 0.15, count: 14 },
  ];

  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (const c of centers) {
    for (let i = 0; i < c.count; i++) {
      const r = c.rMax * (0.18 + (i / c.count) * 0.85) + (rand() - 0.5) * 14;
      const startAngle = rand() * Math.PI * 2;
      const arcSpan = (0.45 + rand() * 1.15) * Math.PI;
      const endAngle = startAngle + arcSpan;
      const x1 = c.cx + Math.cos(startAngle) * r;
      const y1 = c.cy + Math.sin(startAngle) * r * 0.62;
      const x2 = c.cx + Math.cos(endAngle) * r;
      const y2 = c.cy + Math.sin(endAngle) * r * 0.62;
      const largeArc = arcSpan > Math.PI ? 1 : 0;
      const opacity = (0.14 + rand() * 0.24).toFixed(3);
      const sw = (0.7 + rand() * 0.9).toFixed(2);
      paths += `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${(r * 0.62).toFixed(1)} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="rgba(222,232,244,${opacity})" stroke-width="${sw}" fill="none" stroke-linecap="round"/>`;
    }
  }

  // Fine directional car-wash micro-scratches across the panel
  for (let i = 0; i < 95; i++) {
    const x1 = width * (0.06 + rand() * 0.88);
    const y1 = height * (0.16 + rand() * 0.72);
    const len = 28 + rand() * 95;
    const angle = (rand() - 0.5) * 0.95 - 0.18;
    const x2 = x1 + Math.cos(angle) * len;
    const y2 = y1 + Math.sin(angle) * len;
    const mx = (x1 + x2) / 2 + (rand() - 0.5) * 14;
    const my = (y1 + y2) / 2 + (rand() - 0.5) * 14;
    const opacity = (0.11 + rand() * 0.22).toFixed(3);
    const sw = (0.65 + rand() * 0.85).toFixed(2);
    paths += `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="rgba(218,228,240,${opacity})" stroke-width="${sw}" fill="none" stroke-linecap="round"/>`;
  }

  // Subtle milky oxidation micro-haze veil strictly around specular highlight zones (not darkening!)
  const haze = `
    <radialGradient id="haze1" cx="52%" cy="46%" r="48%">
      <stop offset="0%" stop-color="rgba(182, 196, 212, 0.20)" />
      <stop offset="55%" stop-color="rgba(155, 172, 192, 0.11)" />
      <stop offset="100%" stop-color="rgba(155, 172, 192, 0.0)" />
    </radialGradient>
    <rect width="100%" height="100%" fill="url(#haze1)" />
  `;

  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${haze}${paths}</svg>`
  );
}

async function run() {
  // 1. Hero Desktop (16:9)
  const heroDesktop = await sharp(path.join(ARTIFACTS, 'hero_desktop_1796226010822.jpg'))
    .resize(1920, 1080, { fit: 'cover', position: 'center' })
    .toBuffer();
  await exportResponsive('hero-desktop', heroDesktop, [640, 1280, 1920]);

  // 2. Hero Mobile (9:16 dedicated vertical portrait)
  const heroMobile = await sharp(path.join(ARTIFACTS, 'hero_mobile_v3_1796226128137.jpg'))
    .resize(960, 1706, { fit: 'cover', position: 'center' })
    .toBuffer();
  await exportResponsive('hero-mobile', heroMobile, [480, 960]);

  // 3. Hero Closeup (16:9 architectural close-up of Night Blue Porsche 911 hood & LED headlight)
  const closeupMeta = await sharp(path.join(ARTIFACTS, 'craft_01_ppf_1796226151948.jpg')).metadata();
  const closeupCropH = Math.round((closeupMeta.width || 1024) * (9 / 16));
  const closeupTop = Math.round(((closeupMeta.height || 1365) - closeupCropH) * 0.44);
  const heroCloseup = await sharp(path.join(ARTIFACTS, 'craft_01_ppf_1796226151948.jpg'))
    .extract({
      left: 0,
      top: Math.max(0, closeupTop),
      width: closeupMeta.width || 1024,
      height: closeupCropH,
    })
    .resize(1920, 1080, { fit: 'cover' })
    .sharpen(0.8)
    .toBuffer();
  await exportResponsive('hero-closeup', heroCloseup, [640, 1280, 1920]);

  // 4. Philosophy Main (3:4 vertical)
  const philosophyMain = await sharp(path.join(ARTIFACTS, 'philosophy_main_1796226012440.jpg'))
    .resize(1280, 1707, { fit: 'cover' })
    .toBuffer();
  await exportResponsive('philosophy-main', philosophyMain, [640, 1280]);

  // 5. Philosophy Detail (4:5 vertical macro)
  const philosophyDetail = await sharp(path.join(ARTIFACTS, 'philosophy_detail_1796226104120.jpg'))
    .resize(1280, 1600, { fit: 'cover', position: 'center' })
    .toBuffer();
  await exportResponsive('philosophy-detail', philosophyDetail, [640, 1280]);

  // 6. Craft 01 — PPF (3:4 vertical)
  const craftPpf = await sharp(path.join(ARTIFACTS, 'craft_01_ppf_1796226125561.jpg'))
    .resize(1280, 1707, { fit: 'cover' })
    .toBuffer();
  await exportResponsive('craft-01-ppf', craftPpf, [640, 1280]);

  // 7. Craft 02 — Ceramic (3:4 vertical)
  const craftCeramic = await sharp(path.join(ARTIFACTS, 'craft_02_ceramic_1796226144180.jpg'))
    .resize(1280, 1707, { fit: 'cover' })
    .toBuffer();
  await exportResponsive('craft-02-ceramic', craftCeramic, [640, 1280]);

  // 8. Craft 03 — Polishing (3:4 vertical mirror-gloss macro)
  const craftPolish = await sharp(path.join(ARTIFACTS, 'philosophy_main_macro_1796226243178.jpg'))
    .resize(1280, 1707, { fit: 'cover' })
    .toBuffer();
  await exportResponsive('craft-03-polish', craftPolish, [640, 1280]);

  // 9. Craft 04 — Interior (3:4 luxury leather & brushed metal cockpit from verified Pexels 10054673)
  const intMeta = await sharp(path.join(PEXELS, 'interior-c.jpg')).metadata();
  const intW = intMeta.width || 1920;
  const intH = intMeta.height || 1280;
  // Tight architectural crop focusing on leather steering wheel, brushed turbine vents & console (removes lower pedal glow)
  const intCropH = Math.round(intH * 0.72);
  const intCropW = Math.round(intCropH * 0.75);
  const intLeft = Math.round(intW * 0.25);
  const intTop = Math.round(intH * 0.04);
  const craftInterior = await sharp(path.join(PEXELS, 'interior-c.jpg'))
    .extract({
      left: intLeft,
      top: intTop,
      width: Math.min(intCropW, intW - intLeft),
      height: intCropH,
    })
    .resize(1280, 1707, { fit: 'cover', position: 'center' })
    .modulate({ saturation: 0.65, brightness: 0.94 })
    .linear(1.08, -6)
    .toBuffer();
  await exportResponsive('craft-04-interior', craftInterior, [640, 1280]);

  // 10. Transformation — Matched Pair (16:9 macro paint surface under linear studio LED bars)
  const trMeta = await sharp(path.join(ARTIFACTS, 'craft_02_ceramic_1796226144180.jpg')).metadata();
  const trW = trMeta.width || 1024;
  const trH = trMeta.height || 1365;
  const trCropH = Math.round(trW * (9 / 16));
  const trTop = Math.round((trH - trCropH) * 0.45);

  const transformAfter = await sharp(path.join(ARTIFACTS, 'craft_02_ceramic_1796226144180.jpg'))
    .extract({ left: 0, top: trTop, width: trW, height: trCropH })
    .resize(1600, 900, { fit: 'cover' })
    .modulate({ saturation: 1.08, brightness: 1.02 })
    .sharpen(1.1)
    .toBuffer();

  // "Before" has identical framing, angle, lighting & exposure — adds realistic specular diffusion blur + micro-swirls + haze
  const swirlSvg = createSwirlOverlaySvg(1600, 900);
  const transformBefore = await sharp(transformAfter)
    .blur(1.4)
    .modulate({ saturation: 0.68, brightness: 1.01 })
    .linear(0.92, 12)
    .composite([{ input: swirlSvg, blend: 'screen' }])
    .toBuffer();

  await exportResponsive('transform-after', transformAfter, [640, 1280, 1920]);
  await exportResponsive('transform-before', transformBefore, [640, 1280, 1920]);

  // 11. Collection 01 — Porsche 911 (3:2 landscape nocturnal concrete framing)
  const c911Meta = await sharp(path.join(ARTIFACTS, 'hero_mobile_1796226011288.jpg')).metadata();
  const c911W = c911Meta.width || 768;
  const c911H = c911Meta.height || 1365;
  const c911CropH = Math.round(c911W * (2 / 3));
  const c911Top = Math.round(c911H * 0.56);
  const col911 = await sharp(path.join(ARTIFACTS, 'hero_mobile_1796226011288.jpg'))
    .extract({
      left: 0,
      top: Math.min(c911Top, c911H - c911CropH),
      width: c911W,
      height: c911CropH,
    })
    .resize(1600, 1067, { fit: 'cover' })
    .sharpen(0.7)
    .toBuffer();
  await exportResponsive('collection-porsche-911', col911, [640, 1280]);

  // 12. Collection 02 — BMW M4 (3:2 obsidian architectural framing from Pexels 3581833)
  const bmwMeta = await sharp(path.join(PEXELS, 'bmw-2.jpg')).metadata();
  const bmwW = bmwMeta.width || 1920;
  const bmwH = bmwMeta.height || 2688;
  const bmwCropH = Math.round(bmwW * (2 / 3));
  const bmwTop = Math.round((bmwH - bmwCropH) * 0.5);
  const colBmw = await sharp(path.join(PEXELS, 'bmw-2.jpg'))
    .extract({ left: 0, top: bmwTop, width: bmwW, height: bmwCropH })
    .resize(1600, 1067, { fit: 'cover' })
    .modulate({ saturation: 0.72, brightness: 0.96 })
    .tint({ r: 222, g: 234, b: 248 })
    .linear(1.06, -4)
    .toBuffer();
  await exportResponsive('collection-bmw-m4', colBmw, [640, 1280]);

  // 13. Collection 03 — Mercedes-AMG GT (3:2 obsidian twilight grading from Pexels 26563774)
  const amgMeta = await sharp(path.join(PEXELS, 'amg-4.jpg')).metadata();
  const amgW = amgMeta.width || 1920;
  const amgH = amgMeta.height || 2880;
  const amgCropH = Math.round(amgW * (2 / 3));
  const amgTop = Math.round((amgH - amgCropH) * 0.25);
  const colAmg = await sharp(path.join(PEXELS, 'amg-4.jpg'))
    .extract({ left: 0, top: amgTop, width: amgW, height: amgCropH })
    .resize(1600, 1067, { fit: 'cover' })
    .modulate({ saturation: 0.42, brightness: 0.96 })
    .tint({ r: 214, g: 228, b: 246 })
    .linear(1.08, -6)
    .toBuffer();
  await exportResponsive('collection-amg-gt', colAmg, [640, 1280]);

  // 14. Collection 04 — Audi RS6 (3:2 midnight architectural framing from Pexels 8586696)
  const audiMeta = await sharp(path.join(PEXELS, 'audi-2.jpg')).metadata();
  const audiW = audiMeta.width || 1920;
  const audiH = audiMeta.height || 2880;
  const audiCropH = Math.round(audiW * (2 / 3));
  const audiTop = Math.round((audiH - audiCropH) * 0.56);
  const colAudi = await sharp(path.join(PEXELS, 'audi-2.jpg'))
    .extract({ left: 0, top: audiTop, width: audiW, height: audiCropH })
    .resize(1600, 1067, { fit: 'cover' })
    .modulate({ saturation: 0.95, brightness: 1.02 })
    .linear(1.05, -2)
    .toBuffer();
  await exportResponsive('collection-audi-rs6', colAudi, [640, 1280]);

  // 15. Atelier Studio (16:9 daylight pale architectural concrete)
  const atelierStudio = await sharp(path.join(ARTIFACTS, 'atelier_studio_1796226209227.jpg'))
    .resize(1920, 1080, { fit: 'cover' })
    .toBuffer();
  await exportResponsive('atelier-studio', atelierStudio, [640, 1280, 1920]);

  console.log('All media exported successfully to', OUT_DIR);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
