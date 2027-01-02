import fs from 'node:fs';
import path from 'node:path';
import { SIGN_OVERRIDES } from './sign-descriptions.mjs';

const UA = 'ApruebApp/1.2 (https://github.com/NGR-Devs/ApruebApp; educational offline study app)';
const DATA_DIR = path.resolve(process.cwd(), 'public', 'data');
const SVG_DIR = path.join(DATA_DIR, 'svg');

const PAGES = [
  { title: 'Anexo:Señales_de_tráfico_de_peligro_de_España', defaultCat: 'peligro' },
  { title: 'Anexo:Señales_de_tráfico_de_reglamentación_de_España', defaultCat: 'prohibicion' },
  { title: 'Anexo:Señales_de_tráfico_de_indicación_de_España', defaultCat: 'indicacion' },
  { title: 'Anexo:Señales_de_tráfico_de_obras_de_España', defaultCat: 'obras' },
];

// New or significantly redesigned signals introduced/codified by RD 465/2025 (BOE-A-2025-12199).
const NEW_2025_CODES = new Set([
  'P-1e', 'P-8', 'P-20a', 'P-20b', 'P-20c', 'P-21a', 'P-21b', 'P-22a', 'P-22b', 'P-24a', 'P-33', 'P-35',
  'R-1', 'R-2', 'R-105', 'R-106', 'R-107', 'R-111', 'R-114', 'R-115', 'R-116', 'R-118', 'R-119', 'R-120',
  'R-301', 'R-305', 'R-306', 'R-308e',
  'R-407a', 'R-407b', 'R-410', 'R-412b', 'R-420', 'R-421', 'R-422', 'R-515', 'R-516',
  'S-1b', 'S-1c', 'S-2b', 'S-2c', 'S-13', 'S-13a', 'S-14a', 'S-14c', 'S-14d', 'S-14e', 'S-14f',
  'S-15e', 'S-17a', 'S-21', 'S-28', 'S-30a', 'S-31a', 'S-33',
  'S-35', 'S-36', 'S-37', 'S-38', 'S-39', 'S-40', 'S-41', 'S-42', 'S-43', 'S-44', 'S-45', 'S-46', 'S-47', 'S-48', 'S-49',
  'S-50a', 'S-50b', 'S-50c', 'S-50d', 'S-50e', 'S-51a', 'S-51b',
  'S-64a', 'S-64b', 'S-65a', 'S-65b', 'S-66', 'S-68',
  'S-105b', 'S-105c', 'S-105d', 'S-105e', 'S-105f', 'S-117', 'S-128', 'S-129',
  'S-500', 'S-574', 'S-574a', 'S-574b', 'S-574c', 'S-574d', 'S-574e',
  'S-891', 'S-892', 'S-940',
  'S-991', 'S-991a', 'S-991b', 'S-991c', 'S-991d', 'S-991e', 'S-991f', 'S-991g',
  'S-992a', 'S-992b', 'S-992c', 'S-992d', 'S-992e', 'S-993',
]);

// Known Wikipedia filename -> canonical code fixes (typos on es.wikipedia.org)
const FILENAME_CODE_FIX = {
  'Spain_traffic_signal_s63b.svg': 'S-63b',
  'Spain_traffic_signal_s65a.svg': 'S-65a',
  'Spain_traffic_signal_s64b.svg': 'S-64b',
};

const SKIP_FILENAMES = new Set([
  'Spain_traffic_signal_s12b.svg',
]);

const MAX_RAW_SVG_BYTES = 350000;
const MAX_OPT_SVG_BYTES = 220000;

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function classifyCode(code, defaultCat) {
  if (/^T[PRSMB]-/.test(code) || defaultCat === 'obras') return 'obras';
  if (/^P-/.test(code)) return 'peligro';
  if (/^R-([1-6])$/.test(code)) return 'prioridad';
  if (/^R-1\d\d/.test(code) || /^R-3\d\d/.test(code)) return 'prohibicion';
  if (/^R-2\d\d/.test(code)) return 'restriccion';
  if (/^R-4\d\d/.test(code)) return 'obligacion';
  if (/^R-5\d\d/.test(code)) return 'fin_prohibicion';
  if (/^S-/.test(code)) {
    const num = parseInt(code.slice(2), 10);
    if (num >= 800) return 'paneles';
    if (num >= 200) return 'orientacion';
    if (num >= 100) return 'servicios';
    if (num >= 50) return 'carriles';
    return 'indicacion';
  }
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
    .replace(/[\u2010-\u2015\u2212]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeCode(raw) {
  const cleaned = cleanWiki(raw).replace(/\b([PRST][A-Z]?-\d+)\s+([a-z])\b/g, '$1$2');
  const m = cleaned.match(/\b([PRST][A-Z]?-\d+[a-z]?)\b/);
  return m ? m[1] : null;
}

function stripTrailingDot(str) {
  return String(str || '').trim().replace(/\.$/, '').trim();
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
      if (/andorra/i.test(fileName) || SKIP_FILENAMES.has(fileName)) continue;
      const captionRaw = m[2];
      const code = FILENAME_CODE_FIX[fileName] || normalizeCode(captionRaw);
      if (!code) continue;
      if (defaultCat === 'obras' && /^R-(2|101)$/.test(code)) continue;

      const parts = captionRaw.split(/<br\s*\/?>|\n/i).map(cleanWiki).filter(Boolean);
      const textParts = parts.filter((p) => normalizeCode(p) !== code && p.length > 1);
      const fullClean = cleanWiki(captionRaw.replace(code, '')).replace(/^[\s.:—-]+/, '');
      const nombre = stripTrailingDot(textParts[0] || fullClean || code);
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
    if (/andorra/i.test(fileName) || SKIP_FILENAMES.has(fileName)) continue;

    // Replace wikilinks before splitting || so piped links don't corrupt cell boundaries
    const sanitizedRow = row.replace(/\[\[(?!Imagen:|Archivo:|File:)([^|\]]*)\|([^\]]+)\]\]/gi, '$2');

    // Collect cell strings starting with |
    const rawCells = [];
    let current = null;
    for (const line of sanitizedRow.split('\n')) {
      const trimmed = line.trim();
      if (trimmed === '|}') break;
      if (trimmed.startsWith('|')) {
        if (current !== null) rawCells.push(current.trim());
        const body = trimmed.slice(1);
        const inline = body.split('||');
        for (let k = 0; k < inline.length - 1; k++) rawCells.push(inline[k].trim());
        current = inline[inline.length - 1];
      } else if (current !== null) {
        current += '\n' + trimmed;
      }
    }
    if (current !== null) rawCells.push(current.trim());

    const nonImgCells = rawCells.filter((c) => !/\[\[(?:Imagen|Archivo|File)\s*:/i.test(c));
    if (nonImgCells.length === 0) continue;

    // Format A: indicación combined cell (supports both <br /> and newlines)
    if (nonImgCells.length === 1 || (/(?:<br|\n)/i.test(nonImgCells[0]) && nonImgCells[0].length > 30)) {
      const cell = nonImgCells[0];
      const parts = cell.split(/<br\s*\/?>|\n/i).map(cleanWiki).filter(Boolean);
      const codePart = parts.find((p) => {
        const nc = normalizeCode(p);
        return nc && p.length <= 24;
      });
      const code = FILENAME_CODE_FIX[fileName] || (codePart ? normalizeCode(codePart) : normalizeCode(cell));
      if (!code) continue;
      if (defaultCat === 'obras' && /^R-(2|101)$/.test(code)) continue;
      const otherParts = parts.filter((p) => p !== codePart);
      const nombre = stripTrailingDot(otherParts[0] || code);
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
        code = FILENAME_CODE_FIX[fileName] || cand;
        codeIdx = i;
        break;
      }
    }
    if (!code) continue;
    if (defaultCat === 'obras' && /^R-(2|101)$/.test(code)) continue;
    let nombre = stripTrailingDot(cleanWiki(nonImgCells[codeIdx + 1] || ''));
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

function chooseBetterVariant(existing, candidate) {
  const code = candidate.codigo;
  if (code === 'R-301') {
    const isCand50 = /r301-50\.svg$/i.test(candidate.fileName);
    const isEx50 = /r301-50\.svg$/i.test(existing.fileName);
    if (isCand50 && !isEx50) return candidate;
    if (isEx50 && !isCand50) return existing;
  }
  if (code === 'TR-301') {
    const isCandPref = /(?:50|60)\.svg$/i.test(candidate.fileName) || /-(?:50|60)/i.test(candidate.fileName);
    const isExPref = /(?:50|60)\.svg$/i.test(existing.fileName) || /-(?:50|60)/i.test(existing.fileName);
    if (isCandPref && !isExPref) return candidate;
    if (isExPref && !isCandPref) return existing;
  }
  if (code === 'R-200') {
    const isCandStd = /r200\.svg$/i.test(candidate.fileName) && !/peaje/i.test(candidate.fileName);
    const isExStd = /r200\.svg$/i.test(existing.fileName) && !/peaje/i.test(existing.fileName);
    if (isCandStd && !isExStd) return candidate;
    if (isExStd && !isCandStd) return existing;
  }
  if (code === 'TS-210') {
    return existing;
  }
  return candidate.descripcion.length > existing.descripcion.length ? candidate : existing;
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

  // Strip any leading content before <svg and trailing after </svg>
  const startIdx = out.search(/<svg\b/i);
  const endIdx = out.toLowerCase().lastIndexOf('</svg>');
  if (startIdx >= 0 && endIdx > startIdx) {
    out = out.slice(startIdx, endIdx + 6);
  }

  // Ensure xmlns and viewBox exist so CSS sizing and strict XML validation pass
  const svgTagMatch = out.match(/<svg\b[^>]*>/i);
  if (svgTagMatch) {
    let tag = svgTagMatch[0];
    if (!/\bxmlns="http:\/\/www\.w3\.org\/2000\/svg"/i.test(tag)) {
      if (/\bxmlns="[^"]*"/i.test(tag)) {
        tag = tag.replace(/\bxmlns="[^"]*"/i, 'xmlns="http://www.w3.org/2000/svg"');
      } else {
        tag = tag.replace(/<svg\b/i, '<svg xmlns="http://www.w3.org/2000/svg"');
      }
    }
    if (!/\bviewBox\s*=/i.test(tag)) {
      const wM = tag.match(/\bwidth="([\d.]+)(?:px|pt|mm|cm)?"/i);
      const hM = tag.match(/\bheight="([\d.]+)(?:px|pt|mm|cm)?"/i);
      if (wM && hM) {
        tag = tag.replace(/<svg\b/i, `<svg viewBox="0 0 ${wM[1]} ${hM[1]}"`);
      } else {
        tag = tag.replace(/<svg\b/i, '<svg viewBox="0 0 100 100"');
      }
    }
    // Remove fixed width/height when viewBox exists for responsive scaling
    if (/\bviewBox\s*=/i.test(tag)) {
      tag = tag
        .replace(/\s+width="[^"]*"/i, '')
        .replace(/\s+height="[^"]*"/i, '');
    }
    out = out.replace(svgTagMatch[0], tag);
  }
  return out.trim();
}

function isValidLocalSvg(filePath) {
  if (!fs.existsSync(filePath)) return false;
  const txt = fs.readFileSync(filePath, 'utf8').trim();
  if (!/^<svg\b/i.test(txt) || !/<\/svg>$/i.test(txt)) return false;
  if (!txt.includes('xmlns="http://www.w3.org/2000/svg"')) return false;
  if (!/\bviewBox\s*=/i.test(txt)) return false;
  if (/<!ENTITY|\]>|&ns_/i.test(txt)) return false;
  if (/<script\b/i.test(txt) || /<image\b/i.test(txt)) return false;
  if (/<\/?(?:sodipodi|inkscape):/i.test(txt)) return false;
  return true;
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
      const existing = byCode.get(item.codigo);
      if (!existing) {
        byCode.set(item.codigo, item);
      } else {
        byCode.set(item.codigo, chooseBetterVariant(existing, item));
      }
    }
    await sleep(300);
  }

  console.log(`Harvested ${byCode.size} unique signs. Resolving Commons SVG URLs...`);
  const candidates = Array.from(byCode.values());
  const urlMap = await fetchSvgUrlMap(candidates.map((c) => c.fileName));
  console.log(`Resolved ${urlMap.size} SVG URLs from Wikimedia Commons.`);

  const finalList = [];
  const skipped = [];
  const keptLocal = [];
  let totalBytes = 0;

  const RESUME = process.argv.includes('--resume');
  let processed = 0;

  // Polite sequential downloads in small concurrent batches (3 at a time)
  const CONC = 3;
  for (let i = 0; i < candidates.length; i += CONC) {
    const slice = candidates.slice(i, i + CONC);
    await Promise.all(
      slice.map(async (item) => {
        const safeFile = `${item.codigo}.svg`;
        const outFile = path.join(SVG_DIR, safeFile);
        const override = SIGN_OVERRIDES[item.codigo] || {};
        const finalName = stripTrailingDot(override.nombre || item.nombre);
        const finalDesc = (override.descripcion || item.descripcion).trim();

        const useLocalFallback = (reason) => {
          if (isValidLocalSvg(outFile)) {
            totalBytes += fs.statSync(outFile).size;
            if (reason !== 'resumed') keptLocal.push(`${item.codigo} (${reason})`);
            finalList.push({
              codigo: item.codigo,
              categoria: item.categoria,
              nombre: finalName,
              descripcion: finalDesc,
              imagen: `svg/${safeFile}`,
              es_nueva_2025: NEW_2025_CODES.has(item.codigo),
            });
            return true;
          }
          return false;
        };

        if (RESUME && useLocalFallback('resumed')) {
          return;
        }

        const meta = urlMap.get(item.fileName);
        if (!meta) {
          if (!useLocalFallback('no URL')) {
            skipped.push(`${item.codigo} (no URL for ${item.fileName})`);
          }
          return;
        }
        if (meta.size > MAX_RAW_SVG_BYTES) {
          if (!useLocalFallback(`raw ${meta.size} > ${MAX_RAW_SVG_BYTES}`)) {
            skipped.push(`${item.codigo} (raw size ${meta.size} too large)`);
          }
          return;
        }
        try {
          const raw = await downloadSvg(meta.url);
          const clean = optimizeSvg(raw);
          if (/<image\b/i.test(clean)) {
            if (!useLocalFallback('embedded <image>')) {
              skipped.push(`${item.codigo} (contains <image> tag)`);
            }
            return;
          }
          if (clean.length > MAX_OPT_SVG_BYTES) {
            if (!useLocalFallback(`opt ${clean.length} > ${MAX_OPT_SVG_BYTES}`)) {
              skipped.push(`${item.codigo} (optimized size ${clean.length} > ${MAX_OPT_SVG_BYTES})`);
            }
            return;
          }
          fs.writeFileSync(outFile, clean, 'utf8');
          if (!isValidLocalSvg(outFile)) {
            if (!useLocalFallback('failed post-write XML check')) {
              try { fs.unlinkSync(outFile); } catch {}
              skipped.push(`${item.codigo} (failed SVG validation after optimize)`);
            }
            return;
          }
          totalBytes += Buffer.byteLength(clean, 'utf8');
          finalList.push({
            codigo: item.codigo,
            categoria: item.categoria,
            nombre: finalName,
            descripcion: finalDesc,
            imagen: `svg/${safeFile}`,
            es_nueva_2025: NEW_2025_CODES.has(item.codigo),
          });
        } catch (err) {
          if (!useLocalFallback(err.message)) {
            skipped.push(`${item.codigo} (${err.message})`);
          }
        }
      })
    );
    processed += slice.length;
    if (processed % 30 === 0 || processed === candidates.length) {
      console.log(`Progress: ${processed}/${candidates.length} (saved=${finalList.length}, skipped=${skipped.length})`);
    }
    await sleep(300);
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
    'carriles',
    'servicios',
    'orientacion',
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

  // Remove orphan SVGs not referenced in senales_espana_2025.json
  const referenced = new Set(finalList.map((s) => path.basename(s.imagen)));
  let removedOrphans = 0;
  for (const fname of fs.readdirSync(SVG_DIR)) {
    if (fname.endsWith('.svg') && !referenced.has(fname)) {
      fs.unlinkSync(path.join(SVG_DIR, fname));
      removedOrphans += 1;
    }
  }

  // Audit counts & weak descriptions
  const counts = {};
  let new2025 = 0;
  const weak = [];
  const norm = (s) => String(s || '').trim().toLowerCase().replace(/\.$/, '');
  for (const s of finalList) {
    counts[s.categoria] = (counts[s.categoria] || 0) + 1;
    if (s.es_nueva_2025) new2025 += 1;
    if (s.descripcion.trim().length < 35 || norm(s.descripcion) === norm(s.nombre)) {
      weak.push(`${s.codigo} | ${s.nombre} || ${s.descripcion}`);
    }
  }

  console.log(`\nSaved ${finalList.length} signs to ${outPath}`);
  console.log(`New/redesigned 2025: ${new2025}`);
  console.log('By category:', counts);
  console.log(`Total SVG bytes: ${(totalBytes / 1024 / 1024).toFixed(2)} MB (${(totalBytes / 1024).toFixed(1)} KB)`);
  console.log(`Kept local fallbacks: ${keptLocal.length}`);
  if (keptLocal.length) console.log('  local:', keptLocal);
  console.log(`Removed orphan SVGs: ${removedOrphans}`);
  console.log(`Skipped (${skipped.length}):`, skipped);
  console.log(`Weak descriptions (${weak.length}):`);
  for (const w of weak) console.log('  WEAK:', w);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
