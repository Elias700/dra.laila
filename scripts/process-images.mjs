// Gera as imagens otimizadas do site a partir dos originais em public/ (que nunca são sobrescritos).
// Uso: npm run images
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const PUB = 'public';
const OUT = path.join(PUB, 'img');
const SRC = {
  logo: path.join(PUB, 'Logo Dourado Laila Thomé Clinic.png'),
  mesa: path.join(PUB, 'Retrato Profissional em Clínica Estética.png'),
  recepcao: path.join(PUB, 'snapinsta-1795971405915.jpg'),
  blazer: path.join(PUB, 'Retrato Elegante com Blazer Branco.png'),
  predio: path.join(PUB, 'img', 'local-da-clinica.jpeg'),
  pilares: path.join(PUB, 'harmonizacao-pilares.png'),
  bracos: path.join(PUB, 'dra.laila.png'),
};
const NOIR = { r: 15, g: 13, b: 16, alpha: 1 };

/** Recortes editoriais: [nome, origem, {left, top, width, height}, larguras geradas] */
const CROPS = [
  ['laila-hero', SRC.mesa, { left: 128, top: 320, width: 866, height: 1082 }, [432, 480, 648, 866]],
  // Ajustes v2: recortes no formato exato das molduras (4:5), com a composição inteira (letreiro completo,
  // nichos inteiros) — a moldura nunca precisa cortar nem ampliar a imagem.
  ['espaco-letreiro', SRC.recepcao, { left: 2990, top: 150, width: 1106, height: 1382 }, [480, 800, 1106]],
  // Harmonização (imagens enviadas pelo usuário): os 3 painéis de public/harmonizacao-pilares.png (1672x941),
  // só a parte da foto — acima do ícone e do texto gravados, que no site já existem em HTML. Mesma largura (546).
  ['facial-avaliacao', SRC.pilares, { left: 2, top: 0, width: 546, height: 530 }, [546]],
  ['facial-planejamento', SRC.pilares, { left: 565, top: 0, width: 546, height: 530 }, [546]],
  ['facial-naturalidade', SRC.pilares, { left: 1125, top: 0, width: 546, height: 530 }, [546]],
  ['espaco-lustre', SRC.recepcao, { left: 1560, top: 0, width: 930, height: 340 }, [930]],
];

const webp = (img, q = 78) => img.webp({ quality: q, effort: 5, smartSubsample: true });

async function save(img, file) {
  await img.toFile(path.join(OUT, file));
  const m = await sharp(path.join(OUT, file)).metadata();
  console.log(`  ${file} ${m.width}x${m.height}`);
  return m;
}

async function crops() {
  console.log('Recortes editoriais');
  for (const [name, src, box, widths] of CROPS) {
    for (const w of widths) {
      await save(webp(sharp(src).extract(box).resize({ width: w })), `${name}-${w}.webp`);
    }
  }
}

/** Limpa o PNG da logo: pixels com alfa quase zero viram transparentes de verdade (remove o halo vermelho invisível). */
async function cleanLogo() {
  const { data, info } = await sharp(SRC.logo).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b, a] = [data[i], data[i + 1], data[i + 2], data[i + 3]];
    const reddish = r > 150 && g < 80 && b < 80;
    if (a < 20 || reddish) data[i] = data[i + 1] = data[i + 2] = data[i + 3] = 0;
  }
  return sharp(data, { raw: info }).png();
}

async function logo() {
  console.log('Logo e favicon');
  const clean = await (await cleanLogo()).toBuffer();
  const trimmed = await sharp(clean).trim({ threshold: 1 }).png().toBuffer();
  for (const w of [320, 640]) await save(webp(sharp(trimmed).resize({ width: w }), 90), `logo-${w}.webp`);

  // Monograma LT (símbolo no topo central)
  const mono = await sharp(clean).extract({ left: 500, top: 0, width: 720, height: 576 }).trim({ threshold: 1 }).png().toBuffer();
  await save(webp(sharp(mono).resize({ height: 160 }), 90), 'monograma-160.webp');

  const iconOnDark = async (size, pad) => {
    const inner = Math.round(size * (1 - pad * 2));
    const symbol = await sharp(mono).resize({ width: inner, height: inner, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
    return sharp({ create: { width: size, height: size, channels: 4, background: NOIR } })
      .composite([{ input: symbol, gravity: 'center' }])
      .png();
  };
  const iconTransparent = async (size) =>
    sharp(mono).resize({ width: size, height: size, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png();

  await (await iconOnDark(180, 0.14)).toFile(path.join(PUB, 'apple-touch-icon.png'));
  await (await iconOnDark(192, 0.12)).toFile(path.join(PUB, 'icon-192.png'));
  await (await iconOnDark(512, 0.12)).toFile(path.join(PUB, 'icon-512.png'));
  await (await iconOnDark(512, 0.2)).toFile(path.join(PUB, 'icon-maskable-512.png')); // área segura de 80%

  // favicon.ico (PNG embutido, 16/32/48) — fundo escuro para o dourado aparecer na aba clara e na escura
  const sizes = [16, 32, 48];
  const pngs = await Promise.all(sizes.map(async (s) => (await iconOnDark(s, s <= 16 ? 0.04 : 0.08)).toBuffer()));
  await writeFile(path.join(PUB, 'favicon.ico'), buildIco(sizes, pngs));
  await (await iconTransparent(96)).toFile(path.join(PUB, 'favicon-96.png'));
  console.log('  favicon.ico, apple-touch-icon.png, icon-192/512, icon-maskable-512, favicon-96.png');
  return { trimmed, mono };
}

function buildIco(sizes, pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(sizes.length, 4);
  const dir = Buffer.alloc(16 * sizes.length);
  let offset = 6 + dir.length;
  sizes.forEach((s, i) => {
    const o = i * 16;
    dir.writeUInt8(s >= 256 ? 0 : s, o);
    dir.writeUInt8(s >= 256 ? 0 : s, o + 1);
    dir.writeUInt8(0, o + 2);
    dir.writeUInt8(0, o + 3);
    dir.writeUInt16LE(1, o + 4);
    dir.writeUInt16LE(32, o + 6);
    dir.writeUInt32LE(pngs[i].length, o + 8);
    dir.writeUInt32LE(offset, o + 12);
    offset += pngs[i].length;
  });
  return Buffer.concat([header, dir, ...pngs]);
}

/** Recorta cada composição antes|depois em duas metades idênticas, sem a faixa branca central. */
async function cases() {
  console.log('Antes e depois');
  const report = [];
  for (const n of [1, 2, 3]) {
    const file = path.join(PUB, `exemplo${n}.png`);
    const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const { width: W, height: H, channels: C } = info;
    // coluna "branca" = média de brilho > 235 e quase sem variação
    const white = [];
    for (let x = Math.floor(W * 0.4); x < Math.ceil(W * 0.6); x++) {
      let sum = 0, min = 255;
      for (let y = 0; y < H; y += 2) {
        const i = (y * W + x) * C;
        const l = (data[i] + data[i + 1] + data[i + 2]) / 3;
        sum += l;
        if (l < min) min = l;
      }
      if (sum / (H / 2) > 235 && min > 200) white.push(x);
    }
    if (!white.length) throw new Error(`Divisória não encontrada em exemplo${n}.png`);
    const start = white[0];
    const end = white[white.length - 1];
    const margin = 3;
    const leftW = start - margin;
    const rightX = end + 1 + margin;
    const rightW = W - rightX;
    const w = Math.min(leftW, rightW);
    const leftX = leftW - w; // ancorado na divisória para manter o alinhamento
    const before = sharp(file).extract({ left: leftX, top: 0, width: w, height: H });
    const after = sharp(file).extract({ left: rightX, top: 0, width: w, height: H });
    for (const width of [480, w]) {
      await save(webp(before.clone().resize({ width }), 82), `cases/exemplo${n}-antes-${width}.webp`);
      await save(webp(after.clone().resize({ width }), 82), `cases/exemplo${n}-depois-${width}.webp`);
    }
    report.push({ caso: `exemplo${n}`, divisoria: `${start}-${end}`, metade: `${w}x${H}` });
  }
  console.table(report);
}

/** Imagem de compartilhamento 1200x630: fundo noir, logo à esquerda, retrato em arco à direita. */
async function ogImage(logoTrimmed) {
  const W = 1200, H = 630;
  const archW = 380, archH = 520;
  const portrait = await sharp(SRC.mesa).extract({ left: 128, top: 320, width: 866, height: 1082 })
    .resize({ width: archW, height: archH, fit: 'cover', position: 'top' }).png().toBuffer();
  const mask = Buffer.from(`<svg width="${archW}" height="${archH}"><path d="M0 ${archW / 2} A${archW / 2} ${archW / 2} 0 0 1 ${archW} ${archW / 2} V${archH} H0 Z" fill="#fff"/></svg>`);
  const arch = await sharp(portrait).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
  const frame = Buffer.from(`<svg width="${archW + 28}" height="${archH + 14}"><path d="M1 ${archW / 2 + 14} A${archW / 2 + 13} ${archW / 2 + 13} 0 0 1 ${archW + 27} ${archW / 2 + 14} V${archH + 13} H1 Z" fill="none" stroke="#C9A253" stroke-width="1.5" opacity=".85"/></svg>`);
  const logoImg = await sharp(logoTrimmed).resize({ width: 560 }).png().toBuffer();
  const lm = await sharp(logoImg).metadata();
  await sharp({ create: { width: W, height: H, channels: 4, background: NOIR } })
    .composite([
      { input: logoImg, left: 70, top: Math.round((H - (lm.height ?? 0)) / 2) },
      { input: frame, left: W - archW - 90 - 14, top: H - archH - 14 + 14 - 14 },
      { input: arch, left: W - archW - 90, top: H - archH },
    ])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(path.join(PUB, 'og-image.jpg'));
  console.log('  og-image.jpg 1200x630');
}

/**
 * Retrato da seção "Laila Thomé" (ajustes v2): foto do blazer branco, confirmada pelo usuário como sendo a Laila.
 * O PNG tem fundo transparente; ganha 160px transparentes no topo para o arco da moldura não cortar o cabelo,
 * e é recortado em 4:5 (formato da moldura). O fundo blush vem do CSS. WebP com alfa.
 */
async function portrait() {
  console.log('Retrato (Sobre)');
  // em 2 passos: no mesmo pipeline o sharp aplicaria o extract antes do extend
  const padded = await sharp(SRC.blazer)
    .extend({ top: 160, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
  const base = await sharp(padded)
    .extract({ left: 77, top: 0, width: 1100, height: 1375 })
    .png()
    .toBuffer();
  for (const w of [480, 800, 1100]) {
    await save(sharp(base).resize({ width: w }).webp({ quality: 82, alphaQuality: 90, effort: 5 }), `laila-retrato-${w}.webp`);
  }
}

/** Fachada do Ed. Wall Street (Novo espaço): foto inteira, sem recorte. Original de 676x747 (baixa resolução). */
async function building() {
  console.log('Prédio (Novo espaço)');
  for (const w of [480, 676]) {
    await save(webp(sharp(SRC.predio).resize({ width: w }), 82), `espaco-predio-${w}.webp`);
  }
}

/** "Cada rosto, uma história própria": retrato de braços cruzados (PNG recortado, fundo transparente), inteiro. */
async function editorial() {
  console.log('Retrato editorial (Resultados)');
  for (const w of [400, 640, 960]) {
    await save(sharp(SRC.bracos).resize({ width: w }).webp({ quality: 82, alphaQuality: 90, effort: 5 }), `laila-bracos-${w}.webp`);
  }
}

if (!existsSync(OUT)) await mkdir(OUT, { recursive: true });
await mkdir(path.join(OUT, 'cases'), { recursive: true });
await crops();
await portrait();
await building();
await editorial();
const { trimmed } = await logo();
await cases();
await ogImage(trimmed);
console.log('Pronto.');
