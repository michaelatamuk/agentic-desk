import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.argv[2];
const tsv = process.argv[3];
const outDir = process.argv[4] ?? dir;
if (!dir || !tsv) {
  console.error('usage: node render-diagrams.mjs <dir with .excalidraw sources> <translations.tsv> [out dir]');
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });

const files = readdirSync(dir).filter(n => /^foundation-DM-.*\.excalidraw$/.test(n)).sort();
const scenes = new Map(files.map(f => [f, JSON.parse(readFileSync(join(dir, f), 'utf8'))]));

// Rebuild the same unique-text order the translations were authored in.
const unique = [];
const seen = new Set();
for (const f of files) {
  for (const e of scenes.get(f).elements ?? []) {
    if (e.type === 'text' && !e.isDeleted && e.text.trim() && !seen.has(e.text)) {
      seen.add(e.text);
      unique.push(e.text);
    }
  }
}
const translations = new Map();
for (const line of readFileSync(tsv, 'utf8').split(/\r?\n/)) {
  if (!line.trim()) continue;
  const tab = line.indexOf('\t');
  translations.set(unique[Number(line.slice(0, tab))], line.slice(tab + 1));
}
const tr = text => translations.get(text) ?? text;

const esc = s => String(s ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const charWidth = (ch, fs) => (ch === ' ' ? fs * 0.28 : /[\u3000-\u9fff]/.test(ch) ? fs : fs * 0.53);
const widthOf = (s, fs) => [...s].reduce((sum, ch) => sum + charWidth(ch, fs), 0);

function wrap(text, fs, width) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (widthOf(candidate, fs) <= width || !line) line = candidate;
    else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines.length ? lines : [''];
}

/** True extent: arrow/line points are relative offsets and may be negative. */
function boundsOf(e) {
  if ((e.type === 'arrow' || e.type === 'line') && Array.isArray(e.points) && e.points.length) {
    const xs = e.points.map(([dx]) => e.x + dx);
    const ys = e.points.map(([, dy]) => e.y + dy);
    return { minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys) };
  }
  return { minX: e.x, maxX: e.x + (e.width ?? 0), minY: e.y, maxY: e.y + (e.height ?? 0) };
}

const contains = (r, e) => {
  const cx = e.x + (e.width ?? 0) / 2;
  const cy = e.y + (e.height ?? 0) / 2;
  return cx >= r.x && cx <= r.x + r.width && cy >= r.y && cy <= r.y + r.height;
};

for (const f of files) {
  const scene = scenes.get(f);
  const elements = (scene.elements ?? []).filter(e => !e.isDeleted);
  const rects = elements.filter(e => e.type === 'rectangle' && e.width > 20 && e.height > 12);
  const boxes = elements.filter(e => e.type !== 'text');

  // Sequence-diagram arrow labels are small chips sitting on a lifeline. English is wider than
  // Chinese, so grow the chip within its lifeline gap (two lines when needed) instead of shrinking
  // the text to nothing or letting it run across the diagram.
  const insideAny = (r, list) =>
    list.some(
      o => o !== r && o.width >= r.width && o.height >= r.height && contains(o, r) &&
        !(o.width > 1000 && o.height > 400)
    );
  const inGrid = r =>
    rects.some(
      o => o !== r &&
        Math.abs(o.y - r.y) < 2 && Math.abs(o.height - r.height) < 2 &&
        (Math.abs(o.x + o.width - r.x) < 3 || Math.abs(r.x + r.width - o.x) < 3)
    );

  const lifelines = [];
  for (const e of elements) {
    if ((e.type !== 'arrow' && e.type !== 'line') || !Array.isArray(e.points)) continue;
    for (let i = 0; i < e.points.length - 1; i += 1) {
      const [dx1, dy1] = e.points[i];
      const [dx2, dy2] = e.points[i + 1];
      if (Math.abs(dx2 - dx1) < 2 && Math.abs(dy2 - dy1) > 80) lifelines.push(e.x + dx1);
    }
  }
  const verticals = [...new Set(lifelines.map(x => Math.round(x)))];

  for (const r of rects) {
    if (r.height > 34 || r.width > 360) continue;
    if (insideAny(r, rects) || inGrid(r)) continue;
    const inside = elements.filter(
      e => e.type === 'text' && e.x >= r.x - 2 && e.x + e.width <= r.x + r.width + 2 &&
        e.y >= r.y - 2 && e.y + e.height <= r.y + r.height + 2
    );
    if (inside.length !== 1) continue;
    const t = inside[0];
    const raw = tr(t.text);
    const cx = r.x + r.width / 2;
    const left = Math.max(...verticals.filter(x => x < cx - 4), -Infinity);
    const right = Math.min(...verticals.filter(x => x > cx + 4), Infinity);
    const gapW = Number.isFinite(left) && Number.isFinite(right)
      ? Math.max(right - left - 18, 120)
      : 620;

    let fs = Math.min(t.fontSize ?? 16, 14);
    if (widthOf(raw, fs) + 16 <= gapW) {
      const newW = Math.min(widthOf(raw, fs) + 16, gapW);
      r.x = Number.isFinite(left) && Number.isFinite(right)
        ? Math.max(left + 6, Math.min(cx - newW / 2, right - 6 - newW))
        : cx - newW / 2;
      r.width = newW;
      continue;
    }

    let wrapFs = fs;
    let lines = wrap(raw, wrapFs, gapW - 16);
    while (lines.length > 3 && wrapFs > 9.5) {
      wrapFs -= 0.5;
      lines = wrap(raw, wrapFs, gapW - 16);
    }
    if (lines.length <= 3) {
      const lineW = Math.max(...lines.map(line => widthOf(line, wrapFs)));
      const newH = Math.max(r.height, Math.min(lines.length * wrapFs * 1.22 + 8, 50));
      const newW = Math.min(Math.max(lineW + 16, 80), gapW);
      const cy = r.y + r.height / 2;
      r.x = Number.isFinite(left) && Number.isFinite(right)
        ? Math.max(left + 6, Math.min(cx - newW / 2, right - 6 - newW))
        : cx - newW / 2;
      r.width = newW;
      r.y = cy - newH / 2;
      r.height = newH;
      r.__label = { t, lines, fs: wrapFs };
    } else {
      // Very long label in a narrow gap: keep it on one readable line and allow a slight overhang.
      fs = 10;
      const newW = widthOf(raw, fs) + 16;
      r.x = cx - newW / 2;
      r.width = newW;
    }
  }

  const ext = elements.map(boundsOf);
  const minX = Math.min(...ext.map(b => b.minX));
  const minY = Math.min(...ext.map(b => b.minY));
  const maxX = Math.max(...ext.map(b => b.maxX));
  const maxY = Math.max(...ext.map(b => b.maxY));
  const pad = 24;

  // ---- classify text: inside a real container box, or free on the page
  const groups = new Map();
  const free = [];
  for (const e of elements) {
    if (e.type !== 'text' || !e.text.trim()) continue;
    const owner = rects.filter(r => contains(r, e)).sort((a, b) => a.width * a.height - b.width * b.height)[0];
    const band = owner && owner.height <= 70; // thin band or label chip: keep its inline layout
    const pageLike = owner && owner.width > 1000 && owner.height > 400;
    if (owner && !band && !pageLike) {
      if (!groups.has(owner.id)) groups.set(owner.id, { box: owner, texts: [] });
      groups.get(owner.id).texts.push(e);
      e.__owner = owner;
    } else {
      free.push(e);
      e.__owner = owner ?? null;
    }
  }

  const out = [];
  const shapeParts = [];
  for (const e of boxes) {
    const stroke = e.strokeColor ?? '#1e1e1e';
    const fill = !e.backgroundColor || e.backgroundColor === 'transparent' ? 'none' : e.backgroundColor;
    const sw = e.strokeWidth ?? 1;
    const op = typeof e.opacity === 'number' ? e.opacity / 100 : 1;
    if (e.type === 'rectangle' || e.type === 'diamond' || e.type === 'ellipse') {
      const rx = e.type === 'rectangle' && e.roundness ? 14 : 0;
      if (e.type === 'ellipse') {
        shapeParts.push(`<ellipse cx="${e.x + e.width / 2}" cy="${e.y + e.height / 2}" rx="${e.width / 2}" ry="${e.height / 2}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" opacity="${op}"/>`);
      } else {
        shapeParts.push(`<rect x="${e.x}" y="${e.y}" width="${e.width}" height="${e.height}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" opacity="${op}"/>`);
      }
    } else if (e.type === 'arrow' || e.type === 'line') {
      const pts = (e.points ?? [[0, 0]]).map(([dx, dy]) => `${e.x + dx},${e.y + dy}`).join(' ');
      const marker = e.type === 'arrow' ? ` marker-end="url(#arrow)"` : '';
      const dash = e.strokeStyle === 'dashed' ? ' stroke-dasharray="6 4"' : '';
      shapeParts.push(`<polyline points="${pts}" fill="none" stroke="${stroke}" stroke-width="${sw}" opacity="${op}"${dash}${marker}/>`);
    }
  }

  const emit = (t, textOrLines, fs, x, y, anchor, alignWidth) => {
    const lines = Array.isArray(textOrLines)
      ? textOrLines
      : alignWidth
        ? wrap(textOrLines, fs, alignWidth)
        : [textOrLines];
    const lh = fs * 1.22;
    const spans = lines.map((line, i) => `<tspan x="${x}" dy="${i === 0 ? 0 : lh}">${esc(line)}</tspan>`).join('');
    out.push(
      `<text x="${x}" y="${y + fs}" font-family="Segoe UI, Microsoft YaHei, Noto Sans CJK SC, sans-serif" ` +
      `font-size="${fs}" fill="${t.strokeColor ?? '#1e1e1e'}" text-anchor="${anchor}" ` +
      `opacity="${typeof t.opacity === 'number' ? t.opacity / 100 : 1}">${spans}</text>`
    );
    return lines.length * lh;
  };

  // Small label / table cell: one line, shrink until it fits its chip.
  const drawChip = (t, text, box) => {
    const avail = Math.max(box.width - 14, 24);
    let fs = t.fontSize ?? 16;
    while (widthOf(text, fs) > avail && fs > 5) fs -= 0.5;
    const anchor = t.textAlign === 'center' ? 'middle' : t.textAlign === 'right' ? 'end' : 'start';
    const x = anchor === 'middle' ? box.x + box.width / 2 : anchor === 'end' ? box.x + box.width - 6 : box.x + 7;
    emit(t, text, fs, x, box.y + Math.max(2, (box.height - fs * 1.22) / 2), anchor, 0);
  };

  // ---- box-owned text: keep rows side by side, stack rows, shrink only if the box is too short
  for (const { box, texts } of groups.values()) {
    const sortedT = [...texts].sort((a, b) => a.y - b.y || a.x - b.x);
    const rows = [];
    for (const t of sortedT) {
      const last = rows[rows.length - 1];
      const gap = Math.max(10, (t.fontSize ?? 16) * 0.7);
      if (last && t.y - last.top <= gap) last.items.push(t);
      else rows.push({ top: t.y, items: [t] });
    }

    const layoutBox = scale => {
      let cursor = box.y + 4;
      const items = [];
      for (const row of rows) {
        const rowItems = [...row.items].sort((a, b) => a.x - b.x);
        const y = Math.max(row.top, cursor);
        let rowH = 0;
        rowItems.forEach((t, i) => {
          const fs = Math.max(7, (t.fontSize ?? 16) * scale);
          const nextX = rowItems[i + 1] ? rowItems[i + 1].x - 8 : box.x + box.width - 8;
          const avail = Math.max(nextX - t.x, 36);
          const lines = wrap(tr(t.text), fs, avail);
          const h = lines.length * fs * 1.22;
          items.push({ t, fs, lines, x: t.x, y, avail });
          rowH = Math.max(rowH, h);
        });
        cursor = y + rowH + 2;
      }
      return { items, bottom: cursor };
    };

    let scale = 1;
    let layout = layoutBox(scale);
    while (layout.bottom > box.y + box.height - 3 && scale > 0.5) {
      scale -= 0.05;
      layout = layoutBox(scale);
    }
    for (const item of layout.items) {
      const anchor = item.t.textAlign === 'center' ? 'middle' : item.t.textAlign === 'right' ? 'end' : 'start';
      const x = anchor === 'middle' ? box.x + box.width / 2 : anchor === 'end' ? box.x + box.width - 7 : item.x;
      emit(item.t, tr(item.t.text), item.fs, x, item.y, anchor, item.avail);
    }
  }

  // ---- free text: keep the authored position, wrap to the container / page edge
  const allTexts = [...free, ...[...groups.values()].flatMap(g => g.texts)];
  const placed = [];
  const sorted = [...free].sort((a, b) => a.y - b.y || a.x - b.x);
  for (const t of sorted) {
    let fs = t.fontSize ?? 16;
    const anchor = t.textAlign === 'center' ? 'middle' : t.textAlign === 'right' ? 'end' : 'start';
    const x = anchor === 'middle' ? t.x + t.width / 2 : anchor === 'end' ? t.x + t.width : t.x;
    const text = tr(t.text);
    const cy = t.y + (t.height ?? fs) / 2;

    // Label row / table cell: stay on the authored baseline; never run into the next label.
    if (t.__owner && t.__owner.height <= 70) {
      const owner = t.__owner;
      if (owner.__label && owner.__label.t === t) {
        const { lines, fs: lfs } = owner.__label;
        const height = lines.length * lfs * 1.22;
        emit(t, lines, lfs, owner.x + owner.width / 2, owner.y + (owner.height - height) / 2, 'middle', 0);
        continue;
      }
      const nextX = allTexts
        .filter(other => other !== t && other.x > t.x + 8 && Math.abs(other.y + (other.height ?? 0) / 2 - cy) < 14)
        .reduce((min, other) => Math.min(min, other.x), Infinity);
      const rightEdge = Math.min(t.__owner.x + t.__owner.width - 7, nextX - 10);
      const avail = Math.max(rightEdge - x, 40);
      while (widthOf(text, fs) > avail && fs > 6) fs -= 0.5;
      emit(t, text, fs, x, t.y, anchor, 0);
      continue;
    }

    const rightEdge = t.__owner ? t.__owner.x + t.__owner.width - 8 : maxX - 10;
    const avail = Math.max(rightEdge - x, 40);
    const lines = wrap(text, fs, avail);
    const height = lines.length * fs * 1.22;

    const x1 = anchor === 'middle' ? x - Math.min(avail, t.width) / 2 : anchor === 'end' ? x - Math.min(avail, t.width) : x;
    const x2 = x1 + Math.max(t.width, ...lines.map(line => widthOf(line, fs)));
    let yy = t.y;
    let guard = 0;
    let moved = true;
    while (moved && guard < 30) {
      moved = false;
      guard += 1;
      for (const p of placed) {
        if (x1 < p.x2 && x2 > p.x1 && yy < p.y2 + 1 && yy + height > p.y1) {
          yy = p.y2 + 2;
          moved = true;
        }
      }
    }
    placed.push({ x1, x2, y1: yy, y2: yy + height });
    emit(t, text, fs, x, yy, anchor, avail);
  }

  const width = maxX - minX + pad * 2;
  const height = maxY - minY + pad * 2;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" ` +
    `viewBox="${minX - pad} ${minY - pad} ${width} ${height}">` +
    `<defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#233951"/></marker></defs>` +
    `<rect x="${minX - pad}" y="${minY - pad}" width="${width}" height="${height}" fill="#ffffff"/>` +
    `${shapeParts.join('\n')}\n${out.join('\n')}</svg>`;
  const name = f.replace(/^foundation-DM-/, '').replace(/\.excalidraw$/, '.svg');
  writeFileSync(join(outDir, name), svg);
}

console.log('rendered', files.length, 'files;', translations.size, 'translated strings');
