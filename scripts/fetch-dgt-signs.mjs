import fs from 'node:fs';
import path from 'node:path';

const UA = 'ApruebApp/1.1 (https://github.com/NGR-Devs/ApruebApp; educational offline study app)';
const DATA_DIR = path.resolve(process.cwd(), 'public', 'data');
const SVG_DIR = path.join(DATA_DIR, 'svg');

const PAGES = [
  { title: 'Anexo:Señales_de_tráfico_de_peligro_de_España', defaultCat: 'peligro' },
  { title: 'Anexo:Señales_de_tráfico_de_reglamentación_de_España', defaultCat: 'prohibicion' },
  { title: 'Anexo:Señales_de_tráfico_de_indicación_de_España', defaultCat: 'indicacion' },
  { title: 'Anexo:Señales_de_tráfico_de_obras_de_España', defaultCat: 'obras' },
];

// Curated essential Spanish exam signs + RD 465/2025 new/redesigned catalog signs.
const WANTED_CODES = new Set([
  // Peligro (P)
  'P-1', 'P-1a', 'P-1b', 'P-1c', 'P-1d', 'P-1e', 'P-2', 'P-3', 'P-4', 'P-5', 'P-6', 'P-7', 'P-8',
  'P-9a', 'P-10a', 'P-11', 'P-12', 'P-13a', 'P-13b', 'P-14a', 'P-14b', 'P-15', 'P-15a', 'P-15b',
  'P-16a', 'P-16b', 'P-17', 'P-17a', 'P-17b', 'P-18', 'P-19', 'P-20', 'P-20a', 'P-20b', 'P-20c',
  'P-21', 'P-21a', 'P-21b', 'P-22', 'P-22a', 'P-22b', 'P-23', 'P-24', 'P-24a', 'P-25', 'P-26',
  'P-27', 'P-28', 'P-29', 'P-30', 'P-31', 'P-32', 'P-33', 'P-34', 'P-35', 'P-50',
  // Prioridad (R-1..R-6)
  'R-1', 'R-2', 'R-3', 'R-4', 'R-5', 'R-6',
  // Prohibición de entrada (R-1xx)
  'R-100', 'R-101', 'R-102', 'R-103', 'R-104', 'R-105', 'R-106', 'R-107', 'R-108', 'R-109',
  'R-110', 'R-111', 'R-112', 'R-113', 'R-114', 'R-115', 'R-116', 'R-117', 'R-118', 'R-119', 'R-120',
  // Restricción de paso (R-2xx)
  'R-200', 'R-201', 'R-202', 'R-203', 'R-204', 'R-205',
  // Otras prohibiciones o restricciones (R-3xx)
  'R-300', 'R-301', 'R-302', 'R-303', 'R-304', 'R-305', 'R-306', 'R-307', 'R-308', 'R-308a',
  'R-308b', 'R-308c', 'R-308d', 'R-308e', 'R-309', 'R-310',
  // Obligación (R-4xx)
  'R-400a', 'R-400b', 'R-400c', 'R-400d', 'R-400e', 'R-401a', 'R-401b', 'R-402', 'R-403a',
  'R-404', 'R-405', 'R-406', 'R-407a', 'R-407b', 'R-408', 'R-409', 'R-410', 'R-411', 'R-412',
  'R-413', 'R-414', 'R-415', 'R-416', 'R-417', 'R-418', 'R-419', 'R-420', 'R-421', 'R-422',
  // Fin de prohibición / restricción / obligación (R-5xx)
  'R-500', 'R-501', 'R-502', 'R-503', 'R-504', 'R-505', 'R-506',
  // Indicación (S) y paneles (S-8xx / S-9xx)
  'S-1', 'S-1a', 'S-1b', 'S-2', 'S-2a', 'S-3', 'S-5', 'S-7', 'S-11', 'S-13', 'S-13a', 'S-14a',
  'S-15a', 'S-17', 'S-20', 'S-21', 'S-22', 'S-23', 'S-24', 'S-25', 'S-28', 'S-30', 'S-32', 'S-33',
  'S-34', 'S-41', 'S-50', 'S-51', 'S-64', 'S-430', 'S-440', 'S-450',
  'S-800', 'S-810', 'S-820', 'S-830', 'S-850', 'S-860', 'S-880', 'S-890', 'S-991', 'S-991a', 'S-991b', 'S-991c', 'S-991g',
  // Obras (TP/TR/TS)
  'TP-18', 'TP-13a', 'TP-17', 'TP-19', 'TP-25', 'TR-301', 'TR-305', 'TR-500', 'TS-15a', 'TS-1', 'TB-1',
]);

// Known new or significantly redesigned signals introduced/codified by RD 465/2025 (BOE-A-2025-12199).
const NEW_2025_CODES = new Set([
  'P-1e', 'P-8', 'P-20a', 'P-20b', 'P-20c', 'P-21a', 'P-21b', 'P-22a', 'P-22b', 'P-24a', 'P-33', 'P-35',
  'R-118', 'R-119', 'R-120', 'R-301', 'R-305', 'R-306', 'R-420', 'R-421', 'R-422',
  'S-1b', 'S-13a', 'S-14a', 'S-28', 'S-33', 'S-991', 'S-991a', 'S-991b', 'S-991c', 'S-991g',
  'R-1', 'R-2', 'R-105', 'R-106', 'R-107', 'R-114', 'R-115', 'R-116', 'R-407a', 'R-407b', 'R-410',
]);

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function classifyCode(code, defaultCat) {
  if (/^T[PRSB]-/.test(code) || defaultCat === 'obras') return 'obras';
  if (/^P-/.test(code)) return 'peligro';
  if (/^R-([1-6])$/.test(code)) return 'prioridad';
  if (/^R-1\d\d/.test(code) || /^R-3\d\d/.test(code)) return 'prohibicion';
  if (/^R-2\d\d/.test(code)) return 'restriccion';
  if (/^R-4\d\d/.test(code)) return 'obligacion';
  if (/^R-5\d\d/.test(code)) return 'fin_prohibicion';
  if (/^S-8\d\d/.test(code) || /^S-9\d\d/.test(code)) return 'paneles';
  if (/^S-/.test(code)) return 'indicacion';
  return defaultCat;
}

function cleanWiki(text) {
  if (!text) return '';
  return text
    .replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '')
    .replace(/<ref[^/]*\/>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\{\{[^}]+\}\}/g, '')
    .replace(/\[\[(?:[^|\]]*\|)?([^\]]+)\]\]/g, '$1')
    .replace(/'''+/g, '')
    .replace(/''/g, '')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeCode(raw) {
  const m = cleanWiki(raw).match(/\b([PRST][A-Z]?-\d+[a-z]?)\b/);
  return m ? m[1] : null;
}

function parseWikiContent(wikitext, defaultCat) {
  const found = [];

  // 1) Parse <gallery> blocks (used heavily in reglamentación & obras)
  const galleries = wikitext.matchAll(/<gallery[^>]*>([\s\S]*?)<\/gallery>/gi);
  for (const g of galleries) {
    const lines = g[1].split('\n');
    for (const line of lines) {
      const m = line.match(/^\s*(?:Imagen|Archivo|File)\s*:\s*([^|\n]+\.svg)\s*\|([\s\S]*)$/i);
      if (!m) continue;
      const fileName = m[1].trim().replaceAll(' ', '_');
      if (/andorra/i.test(fileName)) continue; // Avoid foreign placeholders
      const captionRaw = m[2];
      const code = normalizeCode(captionRaw);
      if (!code) continue;
      const parts = captionRaw.split(/<br\s*\/?>/i).map(cleanWiki).filter(Boolean);
      const textParts = parts.filter((p) => normalizeCode(p) !== code && p.length > 1);
      const fullClean = cleanWiki(captionRaw.replace(code, '')).replace(/^[\s.:—-]+/, '');
      const nombre = textParts[0] || fullClean || code;
      const descripcion = textParts.slice(1).join(' ') || nombre;
      found.push({
        codigo: code,
        categoria: classifyCode(code, defaultCat),
        nombre,
        descripcion,
        fileName,
      });
    }
  }

  // 2) Parse wikitable rows (used in peligro, prioridad in reglamentación, and indicación)
  const rows = wikitext.split(/\n\|-[^\n]*\n/);
  for (const row of rows) {
    const fileMatch = row.match(/\[\[(?:Imagen|Archivo|File)\s*:\s*([^|\]]+\.svg)/i);
    if (!fileMatch) continue;
    const fileName = fileMatch[1].trim().replaceAll(' ', '_');
    if (/andorra/i.test(fileName)) continue;

    // Collect cell strings starting with |
    const rawCells = [];
    let current = null;
    for (const line of row.split('\n')) {
      const trimmed = line.trim();
      if (trimmed === '|}') break;
      if (trimmed.startsWith('|')) {
        if (current !== null) rawCells.push(current.trim());
        const body = trimmed.slice(1);
        const inline = body.split('||');
        for (let k = 0; k < inline.length - 1; k++) rawCells.push(inline[k].trim());
        current = inline[inline.length - 1];
      } else if (current !== null) {
        current += ' ' + trimmed;
      }
    }
    if (current !== null) rawCells.push(current.trim());

    const nonImgCells = rawCells.filter((c) => !/\[\[(?:Imagen|Archivo|File)\s*:/i.test(c));
    if (nonImgCells.length === 0) continue;

    // Format A: indicación combined cell: '''Autovía<br />S-1a'''<br />Indica el principio...
    if (nonImgCells.length === 1 || (nonImgCells[0].includes('<br') && nonImgCells[0].length > 30)) {
      const cell = nonImgCells[0];
      const parts = cell.split(/<br\s*\/?>/i).map(cleanWiki).filter(Boolean);
      const codePart = parts.find((p) => {
        const nc = normalizeCode(p);
        return nc && p.length <= 24;
      });
      const code = codePart ? normalizeCode(codePart) : normalizeCode(cell);
      if (!code) continue;
      const otherParts = parts.filter((p) => p !== codePart);
      const nombre = otherParts[0] || code;
      const descripcion = otherParts.slice(1).join(' ') || nombre;
      found.push({
        codigo: code,
        categoria: classifyCode(code, defaultCat),
        nombre,
        descripcion,
        fileName,
      });
      continue;
    }

    // Format B: standard separate cells | Code | Name | Meaning
    let codeIdx = -1;
    let code = null;
    for (let i = 0; i < Math.min(nonImgCells.length, 2); i++) {
      const cand = normalizeCode(nonImgCells[i]);
      if (cand && cleanWiki(nonImgCells[i]).length <= 26) {
        code = cand;
        codeIdx = i;
        break;
      }
    }
    if (!code) continue;
    let nombre = cleanWiki(nonImgCells[codeIdx + 1] || '');
    let descripcion = cleanWiki(nonImgCells[codeIdx + 2] || '');
    if (!descripcion && nombre.length > 45) {
      descripcion = nombre;
      nombre = code;
    }
    if (!nombre) nombre = code;
    if (!descripcion) descripcion = nombre;
    found.push({
      codigo: code,
      categoria: classifyCode(code, defaultCat),
      nombre,
      descripcion,
      fileName,
    });
  }

  return found;
}

function optimizeSvg(svgText) {
  let out = svgText
    .replace(/<\?xml[\s\S]*?\?>/gi, '')
    .replace(/<!DOCTYPE\s+[^[>]*(?:\[[\s\S]*?\])?\s*>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<metadata[\s\S]*?<\/metadata>/gi, '')
    .replace(/<sodipodi:namedview\b[^>]*>[\s\S]*?<\/sodipodi:namedview>/gi, '')
    .replace(/<sodipodi:namedview\b[^>]*\/>/gi, '')
    .replace(/<inkscape:([a-zA-Z0-9_-]+)\b[^>]*>[\s\S]*?<\/inkscape:\1>/gi, '')
    .replace(/<inkscape:[a-zA-Z0-9_-]+\b[^>]*\/>/gi, '')
    .replace(/<defs\b[^>]*>\s*<\/defs>/gi, '')
    .replace(/&ns_svg;/g, 'http://www.w3.org/2000/svg')
    .replace(/&ns_xlink;/g, 'http://www.w3.org/1999/xlink')
    .replace(/\s+(?:inkscape|sodipodi|i):[a-zA-Z0-9_-]+="[^"]*"/g, '')
    .replace(/\s+xmlns:(?:inkscape|sodipodi|rdf|cc|dc|svg|x|i|graph|a)="[^"]*"/g, '')
    .replace(/\s+xml:space="[^"]*"/g, '')
    .replace(/\s+enable-background="[^"]*"/g, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/>\s+</g, '><')
    .trim();

  // Ensure a viewBox exists so CSS sizing scales SVGs cleanly
  const svgTagMatch = out.match(/<svg\b[^>]*>/i);
  if (svgTagMatch) {
    let tag = svgTagMatch[0];
    if (!/\bviewBox\s*=/i.test(tag)) {
      const wM = tag.match(/\bwidth="([\d.]+)(?:px|pt|mm|cm)?"/i);
      const hM = tag.match(/\bheight="([\d.]+)(?:px|pt|mm|cm)?"/i);
      if (wM && hM) {
        tag = tag.replace(/<svg\b/i, `<svg viewBox="0 0 ${wM[1]} ${hM[1]}"`);
        out = out.replace(svgTagMatch[0], tag);
      }
    }
    // Remove fixed width/height only if viewBox exists (keeps responsive aspect ratio)
    if (/\bviewBox\s*=/i.test(tag)) {
      const cleanTag = tag
        .replace(/\s+width="[^"]*"/i, '')
        .replace(/\s+height="[^"]*"/i, '');
      out = out.replace(tag, cleanTag);
    }
  }
  return out;
}

async function fetchJson(url, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (res.ok) return res.json();
    if (res.status === 429 || res.status >= 500) {
      await sleep(1200 * attempt);
      continue;
    }
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  throw new Error(`Failed after ${retries} retries: ${url}`);
}

async function fetchSvgUrlMap(fileNames) {
  const map = new Map();
  const unique = [...new Set(fileNames)];
  const BATCH = 40;
  for (let i = 0; i < unique.length; i += BATCH) {
    const chunk = unique.slice(i, i + BATCH).map((n) => `File:${n}`);
    const url =
      'https://commons.wikimedia.org/w/api.php?action=query&titles=' +
      encodeURIComponent(chunk.join('|')) +
      '&prop=imageinfo&iiprop=url|size&format=json';
    const json = await fetchJson(url);
    const pages = Object.values(json.query?.pages || {});
    const normMap = {};
    for (const n of json.query?.normalized || []) normMap[n.to] = n.from;
    for (const p of pages) {
      const info = p.imageinfo?.[0];
      if (!info?.url) continue;
      const origTitle = (normMap[p.title] || p.title).replace(/^File:/i, '').replaceAll(' ', '_');
      map.set(origTitle, { url: info.url, size: info.size || 0 });
    }
    await sleep(300);
  }
  return map;
}

async function downloadSvg(url, retries = 4) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (res.ok) {
      const txt = await res.text();
      if (/<svg\b/i.test(txt)) return txt;
      throw new Error(`Not an SVG response from ${url}`);
    }
    if (res.status === 429 || res.status >= 500) {
      await sleep(1500 * attempt);
      continue;
    }
    throw new Error(`HTTP ${res.status} downloading ${url}`);
  }
  throw new Error(`Failed downloading SVG after retries: ${url}`);
}

async function main() {
  fs.mkdirSync(SVG_DIR, { recursive: true });
  const byCode = new Map();

  for (const page of PAGES) {
    console.log(`Fetching wikitext: ${page.title}`);
    const url =
      'https://es.wikipedia.org/w/api.php?action=query&titles=' +
      encodeURIComponent(page.title) +
      '&prop=revisions&rvprop=content&rvslots=main&format=json';
    const json = await fetchJson(url);
    const pageObj = Object.values(json.query?.pages || {})[0];
    const content = pageObj?.revisions?.[0]?.slots?.main?.['*'] || '';
    const parsed = parseWikiContent(content, page.defaultCat);
    console.log(`  parsed ${parsed.length} sign rows`);
    for (const item of parsed) {
      if (!WANTED_CODES.has(item.codigo)) continue;
      // Prefer entries with better descriptions and avoid duplicates
      const existing = byCode.get(item.codigo);
      if (!existing || item.descripcion.length > existing.descripcion.length) {
        byCode.set(item.codigo, item);
      }
    }
    await sleep(300);
  }

  console.log(`Selected ${byCode.size} curated signs. Resolving Commons SVG URLs...`);
  const candidates = Array.from(byCode.values());
  const urlMap = await fetchSvgUrlMap(candidates.map((c) => c.fileName));
  console.log(`Resolved ${urlMap.size} SVG URLs from Wikimedia Commons.`);

  const finalList = [];
  const skipped = [];
  let totalBytes = 0;

  // Polite sequential downloads in small concurrent batches (4 at a time)
  const CONC = 4;
  for (let i = 0; i < candidates.length; i += CONC) {
    const slice = candidates.slice(i, i + CONC);
    await Promise.all(
      slice.map(async (item) => {
        const meta = urlMap.get(item.fileName);
        if (!meta) {
          skipped.push(`${item.codigo} (no URL for ${item.fileName})`);
          return;
        }
        // Skip exceptionally huge illustrative SVGs (>120 KB raw) to keep APK ultralight
        if (meta.size > 120000) {
          skipped.push(`${item.codigo} (raw size ${meta.size} too large)`);
          return;
        }
        try {
          const raw = await downloadSvg(meta.url);
          const clean = optimizeSvg(raw);
          if (clean.length > 45000) {
            skipped.push(`${item.codigo} (optimized size ${clean.length} > 45KB)`);
            return;
          }
          const safeFile = `${item.codigo}.svg`;
          fs.writeFileSync(path.join(SVG_DIR, safeFile), clean, 'utf8');
          totalBytes += Buffer.byteLength(clean, 'utf8');
          finalList.push({
            codigo: item.codigo,
            categoria: item.categoria,
            nombre: item.nombre,
            descripcion: item.descripcion,
            imagen: `svg/${safeFile}`,
            es_nueva_2025: NEW_2025_CODES.has(item.codigo),
          });
        } catch (err) {
          skipped.push(`${item.codigo} (${err.message})`);
        }
      })
    );
    await sleep(250);
  }

  // Sort cleanly by category order and natural code order
  const catOrder = [
    'peligro',
    'prioridad',
    'prohibicion',
    'restriccion',
    'obligacion',
    'fin_prohibicion',
    'indicacion',
    'paneles',
    'obras',
  ];
  finalList.sort((a, b) => {
    const ca = catOrder.indexOf(a.categoria);
    const cb = catOrder.indexOf(b.categoria);
    if (ca !== cb) return ca - cb;
    return a.codigo.localeCompare(b.codigo, 'es', { numeric: true });
  });

  const outPath = path.join(DATA_DIR, 'senales_espana_2025.json');
  fs.writeFileSync(outPath, JSON.stringify(finalList, null, 2) + '\n', 'utf8');

  const counts = {};
  let new2025 = 0;
  for (const s of finalList) {
    counts[s.categoria] = (counts[s.categoria] || 0) + 1;
    if (s.es_nueva_2025) new2025 += 1;
  }
  console.log(`\nSaved ${finalList.length} signs to ${outPath}`);
  console.log(`New/redesigned 2025: ${new2025}`);
  console.log('By category:', counts);
  console.log(`Total SVG bytes: ${(totalBytes / 1024).toFixed(1)} KB`);
  if (skipped.length) {
    console.log(`Skipped (${skipped.length}):`, skipped.slice(0, 20));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
