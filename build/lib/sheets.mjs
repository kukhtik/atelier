// Сложные листы внутренних страниц — та же грамматика, что у институтского листа:
// несколько проекций, детали, спецификация, легенда, цепочки размеров, примечания.
import { escape } from "./html.mjs";

const W = 1600, H = 1120;
const L = "АБВГДЕЖИКЛМН";

const open = (id, label) =>
  `<svg class="bld sheet-bld" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="${id}" xmlns="http://www.w3.org/2000/svg"><title id="${id}">${escape(label)}</title>`;

const scan = () => `<g class="scanline" aria-hidden="true"><rect x="20" y="-16" width="1560" height="16" fill="var(--accent-primary)" opacity=".06"/><path d="M20 0H1580" stroke="var(--accent-primary)" stroke-width="2" stroke-opacity=".8"/></g>`;

function bubbles(xs, top = 56) {
  return xs
    .map((x, i) => `<circle cx="${x}" cy="${top}" r="11" fill="none" stroke="var(--fg-secondary)" stroke-width="1"/><text x="${x}" y="${top + 4}" text-anchor="middle" class="ax-label" fill="var(--fg-primary)">${L[i]}</text><path d="M${x} ${top + 11}V${H - 26}" stroke="var(--line-grid-decor)" stroke-width="1" stroke-dasharray="12 4 2 4"/>`)
    .join("");
}

function title(text, sub) {
  return `<text x="40" y="86" class="ax-title" fill="var(--fg-primary)">${escape(text)}</text><text x="40" y="106" class="ax-label" fill="var(--fg-secondary)">${escape(sub)}</text>`;
}

function hChain(x1, x2, y, n, label) {
  const step = (x2 - x1) / n, out = [`<path d="M${x1} ${y}H${x2}" stroke="var(--line-structural)" stroke-width="1"/>`];
  for (let i = 0; i <= n; i++) {
    const x = x1 + i * step;
    out.push(`<path d="M${x} ${y - 5}v10" stroke="var(--fg-primary)" stroke-width="1"/>`);
    if (i < n) out.push(`<text x="${x + step / 2}" y="${y - 6}" text-anchor="middle" class="ax-label" fill="var(--fg-secondary)">${label(i + 1)}</text>`);
  }
  return out.join("");
}

function vChain(y1, y2, x, n) {
  const step = (y2 - y1) / n, out = [`<path d="M${x} ${y1}V${y2}" stroke="var(--line-structural)" stroke-width="1"/>`];
  for (let i = 0; i <= n; i++) {
    const y = y1 + i * step;
    out.push(`<path d="M${x - 5} ${y}h10" stroke="var(--fg-primary)" stroke-width="1"/>`);
    if (i < n) out.push(`<text x="${x - 9}" y="${y + step / 2 + 3}" text-anchor="end" class="ax-label" fill="var(--fg-secondary)">${String(i + 1).padStart(2, "0")}</text>`);
  }
  return out.join("");
}

function notes(items, x = 40, y = 1020) {
  return items.map((t, i) => `<text x="${x}" y="${y + i * 15}" class="ax-label" fill="var(--fg-secondary)">${i + 1}. ${escape(t)}</text>`).join("");
}

function legend(items, x, y) {
  return items
    .map((t, i) => `<g class="seq" style="--i:${i}"><circle cx="${x}" cy="${y + i * 21}" r="7" fill="none" stroke="var(--accent-primary)" stroke-width="1"/><text x="${x}" y="${y + i * 21 + 4}" text-anchor="middle" class="ax-label" fill="var(--accent-primary)">${i + 1}</text><text x="${x + 14}" y="${y + i * 21 + 4}" class="ax-label" fill="var(--fg-secondary)">${escape(t)}</text></g>`)
    .join("");
}

/** Таблица спецификации: шапка + строки. */
function spec(rows, x, y, headers, w = 470) {
  const rh = 19, cw = w / headers.length;
  const out = [`<rect x="${x}" y="${y}" width="${w}" height="${rh * (rows.length + 1)}" fill="none" stroke="var(--line-structural)" stroke-width="1"/>`];
  headers.forEach((h, i) => {
    out.push(`<path d="M${x + i * cw} ${y}v${rh * (rows.length + 1)}" stroke="var(--line-structural)" stroke-width="0.7"/>`);
    out.push(`<text x="${x + i * cw + 5}" y="${y + 13}" class="ax-label" fill="var(--fg-primary)">${escape(h)}</text>`);
  });
  out.push(`<path d="M${x} ${y + rh}H${x + w}" stroke="var(--fg-primary)" stroke-width="1.2"/>`);
  rows.forEach((r, ri) => {
    out.push(`<path d="M${x} ${y + rh * (ri + 1)}H${x + w}" stroke="var(--line-grid-decor)" stroke-width="0.7"/>`);
    r.forEach((c, ci) => out.push(`<text x="${x + ci * cw + 5}" y="${y + rh * (ri + 1) + 13}" class="ax-label" fill="var(--fg-secondary)">${escape(String(c))}</text>`));
  });
  return `<g class="seq" style="--i:2">${out.join("")}</g>`;
}

function frame(x, y, w, h, label) {
  return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="var(--line-structural)" stroke-width="1" stroke-dasharray="10 4"/><text x="${x + 4}" y="${y - 6}" class="ax-label" fill="var(--fg-secondary)">${escape(label)}</text></g>`;
}

/* ============ 1. ГОРОД-ЛИНИЯ (Магнитогорск) ============ */
export function linearCity(lang = "ru") {
  const ru = lang === "ru";
  const o = [];
  o.push(bubbles([150, 350, 550, 750, 950, 1150, 1350]));
  o.push(title(ru ? "ГОРОД-ЛИНИЯ · МАГНИТОГОРСК" : "LINEAR CITY · MAGNITOGORSK", ru ? "ЛИСТ 02 · ГЕНПЛАН, ФАСАД, РАЗРЕЗ, УЗЕЛ · 1:2000" : "SHEET 02 · PLAN, ELEVATION, SECTION, JOINT · 1:2000"));

  o.push(`<path d="M40 470H1560" stroke="var(--fg-primary)" stroke-width="2.6"/>`);
  for (let x = 50; x < 1560; x += 14) o.push(`<path d="M${x} 470l-7 7" stroke="var(--line-structural)" stroke-width="0.8"/>`);

  // завод: 4 корпуса, окна сеткой, трубы с дымом
  for (let b = 0; b < 4; b++) {
    const x = 70 + b * 190, w = 160, h = 96 + (b % 2) * 22, y = 470 - h;
    o.push(`<g class="seq" style="--i:${b}"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="var(--bg)" stroke="var(--fg-primary)" stroke-width="2.2"/>`);
    for (let wx = x + 8; wx < x + w - 6; wx += 10) for (let wy = y + 8; wy < 470 - 8; wy += 12) o.push(`<rect x="${wx}" y="${wy}" width="6" height="7" fill="none" stroke="var(--line-structural)" stroke-width="0.6"/>`);
    o.push(`<path d="M${x + 20} ${y}v-64h14v64" fill="none" stroke="var(--fg-primary)" stroke-width="1.8"/>`);
    for (let k = 0; k < 4; k++) o.push(`<ellipse class="pulse" style="--i:${k}" cx="${x + 27 + k * 3}" cy="${y - 70 - k * 10}" rx="${5 + k * 2}" ry="${3 + k}" fill="none" stroke="var(--line-structural)" stroke-width="0.7"/>`);
    o.push(`</g>`);
  }

  // жилые секции: 2 ряда × 12
  for (let row = 0; row < 2; row++) {
    for (let b = 0; b < 12; b++) {
      const x = 830 + b * 60, y = 470 - (row ? 128 : 64), h = 64;
      o.push(`<g class="seq" style="--i:${(b + row) % 11}"><rect x="${x}" y="${y}" width="46" height="${h}" fill="var(--bg)" stroke="var(--fg-primary)" stroke-width="1.7"/>`);
      for (let f = 1; f < 4; f++) o.push(`<path d="M${x} ${y + (f * h) / 4}h46" stroke="var(--line-structural)" stroke-width="0.8"/>`);
      for (let wx = x + 5; wx < x + 43; wx += 9) for (let f = 0; f < 4; f++) o.push(`<rect x="${wx}" y="${y + (f * h) / 4 + 4}" width="5" height="9" fill="none" stroke="var(--line-grid-decor)" stroke-width="0.6"/>`);
      o.push(`<path d="M${x - 2} ${y}h50" stroke="var(--fg-primary)" stroke-width="2"/></g>`);
    }
  }
  const tr = [];
  for (let i = 0; i < 46; i++) { const x = 830 + i * 15; tr.push(`M${x - 3} 462a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M${x} 459v-5`); }
  o.push(`<path d="${tr.join(" ")}" fill="none" stroke="var(--fg-secondary)" stroke-width="0.8"/>`);
  o.push(hChain(70, 1540, 500, 12, (i) => i));

  // генплан-полоса
  o.push(frame(40, 530, 1000, 150, ru ? "ГЕНПЛАН 1:20000" : "SITE PLAN 1:20000"));
  o.push(`<path d="M60 660H1020" stroke="var(--fg-primary)" stroke-width="1.4"/>`);
  for (let x = 70; x < 1020; x += 10) o.push(`<path d="M${x} 660v8" stroke="var(--line-structural)" stroke-width="0.6"/>`);
  for (let b = 0; b < 26; b++) {
    const x = 70 + b * 36;
    o.push(`<rect x="${x}" y="${b % 3 ? 600 : 612}" width="24" height="${b % 3 ? 34 : 22}" fill="none" stroke="var(--line-structural)" stroke-width="0.9"/>`);
    o.push(`<path d="M${x + 4} ${b % 3 ? 606 : 618}h16M${x + 4} ${b % 3 ? 618 : 626}h16" stroke="var(--line-grid-decor)" stroke-width="0.6"/>`);
  }
  o.push(`<path d="M60 570H1020" stroke="var(--fg-secondary)" stroke-width="1" stroke-dasharray="6 4"/>`);

  // разрез секции
  o.push(frame(1080, 530, 280, 210, ru ? "РАЗРЕЗ СЕКЦИИ 1:200" : "SECTION 1:200"));
  for (let f = 0; f < 4; f++) {
    const y = 720 - f * 44;
    o.push(`<g class="seq" style="--i:${f}"><path d="M1100 ${y}H1340" stroke="var(--fg-primary)" stroke-width="2.2"/>`);
    o.push(`<path d="M1100 ${y - 8}H1340" stroke="var(--line-structural)" stroke-width="0.9"/>`);
    for (let x = 1110; x < 1335; x += 14) o.push(`<path d="M${x} ${y}v8" stroke="var(--line-grid-decor)" stroke-width="0.7"/>`);
    o.push(`</g>`);
  }
  o.push(`<path d="M1100 720v10M1340 720v10" stroke="var(--line-structural)" stroke-width="1"/>`);

  // узел стыка
  o.push(frame(1080, 770, 280, 200, ru ? "УЗЕЛ СТЫКА 1:10" : "JOINT 1:10"));
  o.push(`<rect x="1140" y="820" width="90" height="60" fill="none" stroke="var(--fg-primary)" stroke-width="2"/>`);
  o.push(`<rect x="1210" y="850" width="90" height="60" fill="none" stroke="var(--fg-primary)" stroke-width="2"/>`);
  for (let i = 0; i < 6; i++) o.push(`<circle class="pulse" style="--i:${i}" cx="${1200 + (i % 3) * 18}" cy="${835 + Math.floor(i / 3) * 34}" r="3.4" fill="none" stroke="var(--accent-primary)" stroke-width="1.1"/>`);
  o.push(`<path d="M1140 810v-20M1300 900v20" stroke="var(--line-structural)" stroke-width="0.8"/>`);
  o.push(`<text x="1136" y="806" class="ax-label" fill="var(--fg-secondary)">A</text><text x="1304" y="930" class="ax-label" fill="var(--fg-secondary)">B</text>`);

  const rows = ru
    ? [["01", "КОРПУС ЗАВОДА", "4", "160×96"], ["02", "СЕКЦИЯ ЖИЛАЯ", "24", "46×64"], ["03", "МОДУЛЬ СЕТКИ", "—", "60×60"], ["04", "ПОЛОСА ЗЕЛЕНИ", "1", "730"],
       ["05", "ПУТЬ Ж/Д", "1", "1490"], ["06", "УЗЕЛ СТЫКА", "2", "Д1"], ["07", "ПЛАН", "1", "1:20000"], ["08", "РАЗРЕЗ", "1", "1:200"]]
    : [["01", "PLANT BLOCK", "4", "160×96"], ["02", "HOUSING UNIT", "24", "46×64"], ["03", "GRID MODULE", "—", "60×60"], ["04", "GREEN BELT", "1", "730"],
       ["05", "RAILWAY", "1", "1490"], ["06", "JOINT", "2", "D1"], ["07", "PLAN", "1", "1:20000"], ["08", "SECTION", "1", "1:200"]];
  o.push(spec(rows, 40, 700, ru ? ["ПОЗ", "НАИМЕНОВАНИЕ", "КОЛ", "РАЗМЕР"] : ["POS", "NAME", "QTY", "SIZE"], 470));

  o.push(legend(ru ? ["ЗАВОД", "ЖЕЛЕЗНАЯ ДОРОГА", "ЖИЛЫЕ СЕКЦИИ", "ЗЕЛЁНАЯ ПОЛОСА", "ОСИ"] : ["PLANT", "RAILWAY", "HOUSING", "GREEN BELT", "AXES"], 560, 706));
  o.push(vChain(180, 470, 1560, 6));
  o.push(notes(ru
    ? ["МОДУЛЬ 60×60 ЕДИНЫЙ ДЛЯ ВСЕХ МАСШТАБОВ", "ЛИНЕЙНЫЙ ПЛАН 25 КМ", "СЕКЦИИ СБОРНЫЕ, СТЫК УЗЕЛ Д1", "ЗАВОД И ЖИЛЬЁ РАЗДЕЛЕНЫ ПОЛОСОЙ", "РАЗМЕРЫ УСЛОВНЫЕ"]
    : ["60×60 MODULE ACROSS ALL SCALES", "25 KM LINEAR PLAN", "PREFAB UNITS, JOINT D1", "PLANT AND HOUSING SPLIT BY BELT", "DIMENSIONS SCHEMATIC"]));
  return open("bld-linear", ru ? "Город-линия: генплан, фасад, разрез, узел, спецификация" : "Linear city: plan, elevation, section, joint, spec") + o.join("") + scan() + `</svg>`;
}

/* ============ 2. ПРОСТРАНСТВЕННЫЙ ГОРОД (Фридман) ============ */
export function spatialCity(lang = "ru", capsules = 96) {
  const ru = lang === "ru";
  const o = [];
  const x0 = 90, y0 = 170, cols = 16, rows = 6, dx = 66, dy = 52;
  o.push(bubbles([150, 350, 550, 750, 950, 1150, 1350]));
  o.push(title(ru ? "ПРОСТРАНСТВЕННЫЙ ГОРОД · ФРИДМАН" : "SPATIAL CITY · FRIEDMAN", ru ? "ЛИСТ 03 · АКСОНОМЕТРИЯ, ПЛАН, РАЗРЕЗ, УЗЕЛ · 1:5000" : "SHEET 03 · AXONOMETRY, PLAN, SECTION, JOINT · 1:5000"));

  o.push(`<g class="seq" style="--i:0">`);
  for (let c = 0; c <= cols; c++) o.push(`<path d="M${x0 + c * dx} ${y0}v${rows * dy}" stroke="var(--line-structural)" stroke-width="1"/>`);
  for (let r = 0; r <= rows; r++) o.push(`<path d="M${x0} ${y0 + r * dy}h${cols * dx}" stroke="var(--fg-primary)" stroke-width="${r % 2 ? 1 : 2}"/>`);
  o.push(`</g>`);
  const br = [];
  for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) {
    const x = x0 + c * dx, y = y0 + r * dy;
    br.push(`M${x} ${y}L${x + dx} ${y + dy}`);
  }
  o.push(`<g class="seq" style="--i:4"><path d="${br.join(" ")}" stroke="var(--line-grid-decor)" stroke-width="0.55"/></g>`);
  for (let i = 0; i < capsules; i++) {
    const c = i % cols, r = Math.floor(i / cols) % rows;
    const x = x0 + c * dx + 7, y = y0 + r * dy + 9;
    o.push(`<g class="seq" style="--i:${i % 12}"><rect x="${x}" y="${y}" width="46" height="30" fill="var(--surface)" stroke="var(--fg-primary)" stroke-width="1.2"/>`);
    o.push(`<path d="M${x + 4} ${y + 7}h38M${x + 4} ${y + 15}h38M${x + 4} ${y + 23}h26" stroke="var(--line-grid-decor)" stroke-width="0.6"/></g>`);
  }
  o.push(hChain(x0, x0 + cols * dx, 152, 16, (i) => i));

  o.push(frame(40, 610, 620, 300, ru ? "ПЛАН РЕШЁТКИ 1:5000" : "GRID PLAN 1:5000"));
  for (let c = 0; c <= cols; c++) o.push(`<path d="M${60 + (c * 580) / cols} 630v260" stroke="var(--line-grid-decor)" stroke-width="0.7"/>`);
  for (let r = 0; r <= rows; r++) o.push(`<path d="M60 ${630 + (r * 260) / rows}h580" stroke="var(--line-grid-decor)" stroke-width="0.7"/>`);
  for (let i = 0; i < 64; i++) {
    const c = i % cols, r = Math.floor(i / cols) % rows;
    o.push(`<rect x="${63 + (c * 580) / cols}" y="${633 + (r * 260) / rows}" width="${580 / cols - 4}" height="${260 / rows - 4}" fill="none" stroke="var(--line-structural)" stroke-width="0.7"/>`);
  }
  o.push(frame(700, 610, 380, 300, ru ? "РАЗРЕЗ 1:5000" : "SECTION 1:5000"));
  for (let r = 0; r < 6; r++) {
    const y = 900 - r * 44;
    o.push(`<g class="seq" style="--i:${r}"><path d="M720 ${y}H1060" stroke="var(--fg-primary)" stroke-width="2"/>`);
    for (let x = 730; x < 1050; x += 26) o.push(`<rect x="${x}" y="${y - 28}" width="18" height="24" fill="none" stroke="var(--line-structural)" stroke-width="0.8"/>`);
    o.push(`<path d="M730 ${y}V${y + 44}M1050 ${y}V${y + 44}" stroke="var(--line-structural)" stroke-width="1"/></g>`);
  }
  o.push(`<path d="M720 900H1060" stroke="var(--fg-primary)" stroke-width="2.6"/>`);

  o.push(frame(1120, 610, 440, 300, ru ? "УЗЕЛ КАПСУЛЫ 1:20" : "CAPSULE JOINT 1:20"));
  o.push(`<rect x="1180" y="680" width="150" height="90" fill="none" stroke="var(--fg-primary)" stroke-width="2"/>`);
  for (let i = 0; i < 8; i++) o.push(`<circle class="pulse" style="--i:${i}" cx="${1200 + (i % 4) * 36}" cy="${700 + Math.floor(i / 4) * 50}" r="4" fill="none" stroke="var(--accent-primary)" stroke-width="1.2"/>`);
  o.push(`<path d="M1330 725h120" stroke="var(--line-structural)" stroke-width="1" stroke-dasharray="6 3"/><text x="1370" y="718" class="ax-label" fill="var(--fg-secondary)">${ru ? "СЪЁМ" : "DEMOUNT"}</text>`);
  o.push(`<path d="M1180 770v40M1330 770v40" stroke="var(--line-structural)" stroke-width="1"/>`);

  const rowsT = ru
    ? [["01", "ПЛАТФОРМА", "7", "16×6"], ["02", "КОЛОННА", "102", "h60"], ["03", "РАСКОС", "96", "45°"], ["04", "КАПСУЛА", String(capsules), "46×30"],
       ["05", "УЗЕЛ", "8", "Д1"], ["06", "ПЛАН", "1", "1:5000"], ["07", "РАЗРЕЗ", "1", "1:5000"]]
    : [["01", "PLATFORM", "7", "16×6"], ["02", "COLUMN", "102", "h60"], ["03", "BRACE", "96", "45°"], ["04", "CAPSULE", String(capsules), "46×30"],
       ["05", "JOINT", "8", "D1"], ["06", "PLAN", "1", "1:5000"], ["07", "SECTION", "1", "1:5000"]];
  o.push(spec(rowsT, 40, 690, ru ? ["ПОЗ", "ЭЛЕМЕНТ", "КОЛ", "РАЗМЕР"] : ["POS", "ELEMENT", "QTY", "SIZE"], 470));
  o.push(legend(ru ? ["ПЛАТФОРМА", "КОЛОННА", "РАСКОС", "КАПСУЛА", "ПЛАН"] : ["PLATFORM", "COLUMN", "BRACE", "CAPSULE", "PLAN"], 560, 696));
  o.push(notes(ru
    ? ["РЕШЁТКА НЕСУЩАЯ, ЗАПОЛНЕНИЕ СЪЁМНОЕ", "ПРОЛЁТ 66, ШАГ 52", "КАПСУЛЫ СТАВЯТСЯ ЖИТЕЛЕМ", "ПЛАН СВОБОДНЫЙ", "РАЗМЕРЫ УСЛОВНЫЕ"]
    : ["GRID IS STRUCTURE, INFILL DEMOUNTABLE", "SPAN 66, STEP 52", "RESIDENT PLACES CAPSULES", "FREE PLAN", "DIMENSIONS SCHEMATIC"]));
  return open("bld-spatial", ru ? "Пространственный город: аксонометрия, план, разрез, узел" : "Spatial city: axonometry, plan, section, joint") + o.join("") + scan() + `</svg>`;
}

/* ============ 3. БАШНЯ III ИНТЕРНАЦИОНАЛА (Татлин) ============ */
export function tatlinTower(lang = "ru", links = []) {
  const ru = lang === "ru";
  const o = [];
  const cx = 470, top = 200, bottom = 660, tilt = 0.5;
  const ax = (t) => cx + (t - 0.5) * 300 * tilt;
  o.push(bubbles([150, 350, 550, 750, 950, 1150, 1350]));
  o.push(title(ru ? "БАШНЯ III ИНТЕРНАЦИОНАЛА · ТАТЛИН" : "MONUMENT TO THE THIRD INTERNATIONAL · TATLIN", ru ? "ЛИСТ 04 · ФАСАД, РАЗРЕЗ, ПЛАН, УЗЕЛ · 1:1000" : "SHEET 04 · ELEVATION, SECTION, PLAN, JOINT · 1:1000"));

  o.push(`<path d="M60 660H1060" stroke="var(--fg-primary)" stroke-width="2.6"/>`);
  for (let x = 70; x < 1060; x += 14) o.push(`<path d="M${x} 660l-7 7" stroke="var(--line-structural)" stroke-width="0.8"/>`);
  o.push(`<path d="M${ax(0)} 660L${ax(1)} ${top}" stroke="var(--fg-primary)" stroke-width="3"/>`);

  for (let t = 0; t < 2; t++) for (let turn = 0; turn < 4; turn++) {
    const pts = [];
    for (let i = 0; i <= 50; i++) {
      const u = i / 50, y = bottom - (bottom - top) * u;
      const a = (u * 4 - turn) * Math.PI * 2 + t * Math.PI;
      pts.push(`${(ax(u) + Math.cos(a) * 84).toFixed(1)} ${(y + Math.sin(a) * 20).toFixed(1)}`);
    }
    o.push(`<g class="seq" style="--i:${turn + t * 4}"><path d="M${pts.join(" L")}" fill="none" stroke="var(--fg-primary)" stroke-width="${t ? 1 : 1.8}" stroke-opacity=".92"/></g>`);
  }
  const rungs = [];
  for (let i = 0; i <= 60; i++) {
    const u = i / 60, y = bottom - (bottom - top) * u;
    const a = u * 4 * Math.PI * 2;
    rungs.push(`M${(ax(u) + Math.cos(a) * 84).toFixed(1)} ${(y + Math.sin(a) * 20).toFixed(1)}L${ax(u).toFixed(1)} ${y.toFixed(1)}`);
  }
  o.push(`<g class="seq" style="--i:6"><path d="${rungs.join(" ")}" stroke="var(--line-structural)" stroke-width="0.6"/></g>`);

  [["КУБ / CUBE", 0.18, "cube"], ["ПИРАМИДА / PYRAMID", 0.4, "pyr"], ["ЦИЛИНДР / CYLINDER", 0.62, "cyl"], ["ПОЛУСФЕРА / HEMI", 0.82, "hemi"]].forEach(([name, u, kind], i) => {
    const y = bottom - (bottom - top) * u, x = ax(u);
    o.push(`<g class="seq pulse" style="--i:${i}">`);
    if (kind === "cube") o.push(`<rect x="${x - 30}" y="${y - 30}" width="60" height="60" fill="var(--bg)" stroke="var(--accent-primary)" stroke-width="1.6"/><path d="M${x - 30} ${y - 30}l14 -12h60l-14 12M${x + 30} ${y - 30}v60l14 -12v-60" fill="none" stroke="var(--accent-primary)" stroke-width="1"/>`);
    if (kind === "pyr") o.push(`<path d="M${x - 34} ${y + 30}L${x} ${y - 38}L${x + 34} ${y + 30}Z" fill="var(--bg)" stroke="var(--accent-primary)" stroke-width="1.6"/><path d="M${x - 34} ${y + 30}L${x + 40} ${y + 22}L${x + 34} ${y + 30}" fill="none" stroke="var(--accent-primary)" stroke-width="0.9"/>`);
    if (kind === "cyl") o.push(`<rect x="${x - 28}" y="${y - 28}" width="56" height="56" fill="var(--bg)" stroke="var(--accent-primary)" stroke-width="1.6"/><ellipse cx="${x}" cy="${y - 28}" rx="28" ry="8" fill="none" stroke="var(--accent-primary)" stroke-width="1.1"/><ellipse cx="${x}" cy="${y + 28}" rx="28" ry="8" fill="none" stroke="var(--accent-primary)" stroke-width="0.9"/>`);
    if (kind === "hemi") o.push(`<path d="M${x - 32} ${y + 26}A32 32 0 0 1 ${x + 32} ${y + 26}Z" fill="var(--bg)" stroke="var(--accent-primary)" stroke-width="1.6"/><ellipse cx="${x}" cy="${y + 26}" rx="32" ry="9" fill="none" stroke="var(--accent-primary)" stroke-width="0.9"/>`);
    o.push(`<path d="M${x + 34} ${y}H${x + 86}" stroke="var(--line-structural)" stroke-width="0.8"/><circle cx="${x + 34}" cy="${y}" r="2" fill="var(--accent-primary)"/><text x="${x + 92}" y="${y + 4}" class="ax-label" fill="var(--accent-primary)">${name}</text></g>`);
  });
  o.push(hChain(ax(0) - 120, ax(1) + 120, 700, 8, (i) => i));

  o.push(frame(1080, 150, 250, 500, ru ? "РАЗРЕЗ 1:1000" : "SECTION 1:1000"));
  for (let i = 1; i < 21; i++) o.push(`<path d="M1096 ${150 + i * 24}h218" stroke="var(--line-grid-decor)" stroke-width="0.6"/>`);
  o.push(`<path d="M1096 640V160h218" fill="none" stroke="var(--fg-primary)" stroke-width="2"/>`);
  for (let i = 0; i < 4; i++) o.push(`<rect x="1120" y="${560 - i * 110}" width="60" height="30" fill="none" stroke="var(--accent-primary)" stroke-width="1"/>`);
  o.push(`<path d="M1140 640l60 -470" stroke="var(--fg-primary)" stroke-width="2"/>`);

  o.push(frame(1360, 150, 200, 220, ru ? "ПЛАН 1:2000" : "PLAN 1:2000"));
  o.push(`<circle cx="1460" cy="260" r="80" fill="none" stroke="var(--fg-primary)" stroke-width="1.6"/>`);
  o.push(`<circle cx="1460" cy="260" r="54" fill="none" stroke="var(--line-structural)" stroke-width="1"/>`);
  for (let i = 0; i < 3; i++) o.push(`<rect x="${1430 + i * 20}" y="245" width="14" height="14" fill="none" stroke="var(--accent-primary)" stroke-width="1"/>`);

  o.push(frame(1360, 390, 200, 260, ru ? "УЗЕЛ 1:5" : "JOINT 1:5"));
  o.push(`<rect x="1390" y="440" width="140" height="90" fill="none" stroke="var(--fg-primary)" stroke-width="2"/>`);
  for (let i = 0; i < 6; i++) o.push(`<circle class="pulse" style="--i:${i}" cx="${1408 + (i % 3) * 46}" cy="${462 + Math.floor(i / 3) * 44}" r="5" fill="none" stroke="var(--accent-primary)" stroke-width="1.3"/>`);
  o.push(`<path d="M1390 440l-26 -30M1530 530l26 30" stroke="var(--line-structural)" stroke-width="1"/>`);

  const n = Math.max(links.length, 3);
  for (let i = 0; i < n; i++) {
    const l = links[i], y = 180 + i * 54;
    if (l) o.push(`<a href="${l.href}" rel="noopener" class="seq" style="--i:${i}" aria-label="${l.label}"><rect x="40" y="${y}" width="170" height="36" fill="var(--accent-primary)" fill-opacity=".12" stroke="var(--accent-primary)" stroke-width="1.6"/><text x="52" y="${y + 23}" class="ax-label" fill="var(--accent-primary)">${escape(l.label)}</text></a>`);
  }

  const rowsT = ru
    ? [["01", "СПИРАЛЬ", "2", "h470"], ["02", "ПОПЕРЕЧИНА", "60", "84"], ["03", "КУБ", "1", "60³"], ["04", "ПИРАМИДА", "1", "68"],
       ["05", "ЦИЛИНДР", "1", "56"], ["06", "ПОЛУСФЕРА", "1", "64"], ["07", "УЗЕЛ", "6", "Д1"], ["08", "НАКЛОН", "—", "23,5°"]]
    : [["01", "HELIX", "2", "h470"], ["02", "RUNG", "60", "84"], ["03", "CUBE", "1", "60³"], ["04", "PYRAMID", "1", "68"],
       ["05", "CYLINDER", "1", "56"], ["06", "HEMISPHERE", "1", "64"], ["07", "JOINT", "6", "D1"], ["08", "TILT", "—", "23.5°"]];
  o.push(spec(rowsT, 40, 760, ru ? ["ПОЗ", "ЭЛЕМЕНТ", "КОЛ", "РАЗМЕР"] : ["POS", "ELEMENT", "QTY", "SIZE"], 440));
  o.push(legend(ru ? ["СПИРАЛЬ", "ОБОЙМА", "ОБЪЁМЫ", "РАЗРЕЗ", "УЗЕЛ"] : ["HELIX", "LATTICE", "VOLUMES", "SECTION", "JOINT"], 520, 766));
  o.push(vChain(top, bottom, 1000, 8));
  o.push(notes(ru
    ? ["ОСЬ НАКЛОНЕНА НА 23,5°", "ОБЪЁМЫ ВРАЩАЮТСЯ: КУБ — ГОД, ПИРАМИДА — МЕСЯЦ", "ЦИЛИНДР — СУТКИ, ПОЛУСФЕРА — ЧАС", "ВЫСОТА 400 М", "РАЗМЕРЫ УСЛОВНЫЕ"]
    : ["AXIS TILTED 23.5°", "VOLUMES ROTATE: CUBE — YEAR, PYRAMID — MONTH", "CYLINDER — DAY, HEMISPHERE — HOUR", "HEIGHT 400 M", "DIMENSIONS SCHEMATIC"]));
  return open("bld-tatlin", ru ? "Башня III Интернационала: фасад, разрез, план, узел" : "Tatlin tower: elevation, section, plan, joint") + o.join("") + scan() + `</svg>`;
}
