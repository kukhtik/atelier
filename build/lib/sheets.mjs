// Сложные листы для внутренних страниц: город-линия, пространственный город, башня Татлина.
import { escape } from "./html.mjs";

const W = 1600, H = 760;

function svgOpen(id, label) {
  return `<svg class="bld sheet-bld" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="${id}" xmlns="http://www.w3.org/2000/svg"><title id="${id}">${escape(label)}</title>`;
}
const scan = () => `<g class="scanline" aria-hidden="true"><path d="M20 0H1580" stroke="var(--accent-primary)" stroke-width="1" stroke-opacity=".4"/></g>`;

function gridBubbles(xs, top = 64) {
  return xs
    .map((x, i) => {
      const l = "АБВГДЕЖИКЛМН"[i % 12];
      return `<circle cx="${x}" cy="${top}" r="12" fill="none" stroke="var(--fg-secondary)" stroke-width="1"/><text x="${x}" y="${top + 5}" text-anchor="middle" class="ax-label" fill="var(--fg-primary)">${l}</text><path d="M${x} ${top + 12}V${H - 90}" stroke="var(--line-grid-decor)" stroke-width="1" stroke-dasharray="12 4 2 4"/>`;
    })
    .join("");
}

function noteBlock(notes, x = 60, y = 620) {
  return notes.map((t, i) => `<text x="${x}" y="${y + i * 16}" class="ax-label" fill="var(--fg-secondary)">${i + 1}. ${escape(t)}</text>`).join("");
}

function legendBlock(items, x = 1180, y = 470) {
  return items
    .map((t, i) => `<g class="seq" style="--i:${i}"><circle cx="${x}" cy="${y + i * 24}" r="8" fill="none" stroke="var(--accent-primary)" stroke-width="1"/><text x="${x}" y="${y + i * 24 + 4}" text-anchor="middle" class="ax-label" fill="var(--accent-primary)">${i + 1}</text><text x="${x + 16}" y="${y + i * 24 + 4}" class="ax-label" fill="var(--fg-secondary)">${escape(t)}</text></g>`)
    .join("");
}

/** Город-линия (Магнитогорск): линейный план, завод, железная дорога, жилые секции. */
export function linearCity(lang = "ru") {
  const ru = lang === "ru";
  const out = [];
  out.push(gridBubbles([160, 340, 520, 700, 880, 1060, 1240, 1420]));
  // земля
  out.push(`<path d="M40 600H1560" stroke="var(--fg-primary)" stroke-width="2.6"/>`);
  for (let x = 50; x < 1560; x += 16) out.push(`<path d="M${x} 600l-8 8" stroke="var(--line-structural)" stroke-width="0.8"/>`);
  // железная дорога
  out.push(`<g class="seq" style="--i:0"><path d="M40 556H1560" stroke="var(--fg-primary)" stroke-width="1.6"/><path d="M40 566H1560" stroke="var(--fg-primary)" stroke-width="1.6"/>`);
  for (let x = 50; x < 1560; x += 12) out.push(`<path d="M${x} 556v10" stroke="var(--line-structural)" stroke-width="0.8"/>`);
  out.push(`</g>`);
  // завод: корпуса с окнами и трубами
  for (let i = 0; i < 4; i++) {
    const x = 120 + i * 250, w = 200, h = 60 + i * 8;
    out.push(`<g class="seq" style="--i:${i + 1}"><rect x="${x}" y="${596 - h}" width="${w}" height="${h}" fill="var(--bg)" stroke="var(--fg-primary)" stroke-width="2"/>`);
    for (let wx = x + 10; wx < x + w - 8; wx += 8) out.push(`<path d="M${wx} ${596 - h + 8}v${h - 14}" stroke="var(--line-structural)" stroke-width="0.7"/>`);
    out.push(`<path d="M${x + w - 30} ${596 - h}v-56" stroke="var(--fg-primary)" stroke-width="2"/>`);
    out.push(`<path d="M${x + w - 34} ${596 - h - 56}h8" stroke="var(--fg-primary)" stroke-width="1.6"/></g>`);
  }
  // второй ряд секций (в глубине)
  for (let b = 0; b < 14; b++) {
    const x = 706 + b * 60, y = 366;
    out.push(`<g class="seq" style="--i:${b % 8}"><rect x="${x}" y="${y}" width="46" height="54" fill="none" stroke="var(--line-structural)" stroke-width="1"/>`);
    for (let wx = x + 6; wx < x + 44; wx += 12) out.push(`<path d="M${wx} ${y + 8}v38" stroke="var(--line-grid-decor)" stroke-width="0.6"/>`);
    out.push(`</g>`);
  }
  // жилые линейные секции: 14 блоков, 4 этажа, окна
  for (let b = 0; b < 14; b++) {
    const x = 700 + b * 60, y = 420;
    out.push(`<g class="seq" style="--i:${b % 10}"><rect x="${x}" y="${y}" width="46" height="120" fill="var(--bg)" stroke="var(--fg-primary)" stroke-width="1.8"/>`);
    for (let f = 0; f < 4; f++) out.push(`<path d="M${x} ${y + f * 30}h46" stroke="var(--line-structural)" stroke-width="0.9"/>`);
    for (let wx = x + 6; wx < x + 44; wx += 8) for (let f = 0; f < 4; f++) out.push(`<rect x="${wx}" y="${y + f * 30 + 6}" width="4" height="16" fill="none" stroke="var(--line-structural)" stroke-width="0.6"/>`);
    out.push(`</g>`);
  }
  // зелёная полоса и деревья
  const trees = [];
  for (let i = 0; i < 80; i++) { const x = 690 + i * 11, y = 570; trees.push(`M${x - 4} ${y}a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M${x} ${y - 4}v-6`); }
  out.push(`<g class="seq" style="--i:5"><path d="M680 560H1560" stroke="var(--fg-secondary)" stroke-width="1.2"/><path d="${trees.join(" ")}" fill="none" stroke="var(--fg-secondary)" stroke-width="0.8"/></g>`);
  // план-полоса
  out.push(`<g class="seq" style="--i:6"><rect x="120" y="640" width="1180" height="46" fill="none" stroke="var(--line-structural)" stroke-width="1" stroke-dasharray="8 4"/>`);
  for (let x = 140; x < 1300; x += 30) out.push(`<path d="M${x} 648v30" stroke="var(--line-grid-decor)" stroke-width="0.7"/>`);
  out.push(`<text x="120" y="634" class="ax-label" fill="var(--fg-secondary)">${ru ? "ПЛАН 1:20000" : "PLAN 1:20000"}</text></g>`);
  // размерная цепочка
  out.push(`<g>${[160, 340, 520, 700, 880, 1060, 1240, 1420].map((x, i) => `<path d="M${x - 4} 706l8-8" stroke="var(--fg-primary)" stroke-width="1"/>${i < 7 ? `<text x="${x + 90}" y="702" text-anchor="middle" class="ax-label" fill="var(--fg-secondary)">${i + 1}</text>` : ""}`).join("")}<path d="M160 702H1420" stroke="var(--line-structural)" stroke-width="1"/></g>`);
  // вставка: разрез секции
  out.push(`<g class="seq" style="--i:9"><rect x="960" y="120" width="240" height="200" fill="none" stroke="var(--line-structural)" stroke-width="1"/>`);
  for (let i = 1; i < 4; i++) out.push(`<path d="M960 ${120 + i * 50}h240" stroke="var(--line-grid-decor)" stroke-width="0.7"/>`);
  for (let i = 0; i < 12; i++) out.push(`<path d="M${970 + i * 20} 320l0-12" stroke="var(--line-structural)" stroke-width="0.7"/>`);
  out.push(`<text x="960" y="112" class="ax-label" fill="var(--fg-secondary)">${ru ? "РАЗРЕЗ СЕКЦИИ 1:200" : "SECTION 1:200"}</text></g>`);
  out.push(legendBlock(ru ? ["ЗАВОД", "ЖЕЛЕЗНАЯ ДОРОГА", "ЖИЛЫЕ СЕКЦИИ", "ЗЕЛЁНАЯ ПОЛОСА", "ПЛАН", "ОСИ"] : ["PLANT", "RAILWAY", "HOUSING", "GREEN BELT", "PLAN", "AXES"]));
  out.push(noteBlock(ru ? ["ЛИНЕЙНЫЙ ПЛАН 25 КМ", "МОДУЛЬ 60×120", "СЕКЦИИ СБОРНЫЕ", "РАЗМЕРЫ УСЛОВНЫЕ"] : ["25 KM LINEAR PLAN", "MODULE 60×120", "PREFAB SECTIONS", "DIMENSIONS SCHEMATIC"]));
  return svgOpen("bld-linear", ru ? "Город-линия: план, завод, жилые секции" : "Linear city: plan, plant, housing") + out.join("") + scan() + `</svg>`;
}

/** Пространственный город (Фридман): решётка, платформы, капсулы. */
export function spatialCity(lang = "ru", capsules = 96) {
  const ru = lang === "ru";
  const out = [];
  const x0 = 90, y0 = 140, cols = 16, rows = 6, dx = 74, dy = 62;
  out.push(gridBubbles([160, 360, 560, 760, 960, 1160, 1360]));
  out.push(`<g class="seq" style="--i:0">`);
  for (let c = 0; c <= cols; c++) out.push(`<path d="M${x0 + c * dx} ${y0}v${rows * dy}" stroke="var(--line-structural)" stroke-width="1"/>`);
  for (let r = 0; r <= rows; r++) out.push(`<path d="M${x0} ${y0 + r * dy}h${cols * dx}" stroke="var(--line-structural)" stroke-width="1"/>`);
  out.push(`</g>`);
  // платформы
  for (let r = 1; r <= rows; r++) {
    out.push(`<g class="seq" style="--i:${r}"><path d="M${x0} ${y0 + r * dy}h${cols * dx}" stroke="var(--fg-primary)" stroke-width="2.4"/></g>`);
  }
  // колонны с раскосами
  const braces = [];
  for (let c = 0; c <= cols; c += 1) {
    for (let r = 0; r < rows; r++) {
      const x = x0 + c * dx, y = y0 + r * dy;
      braces.push(`M${x} ${y}L${x + dx} ${y + dy}`);
    }
  }
  out.push(`<g class="seq" style="--i:5"><path d="${braces.join(" ")}" stroke="var(--line-grid-decor)" stroke-width="0.6"/></g>`);
  // капсулы
  for (let i = 0; i < capsules; i++) {
    const c = i % cols, r = Math.floor(i / cols) % rows;
    const x = x0 + c * dx + 8, y = y0 + r * dy + 10;
    out.push(`<g class="seq" style="--i:${i % 12}"><rect x="${x}" y="${y}" width="52" height="34" fill="var(--surface)" stroke="var(--fg-primary)" stroke-width="1.3"/>`);
    out.push(`<path d="M${x + 5} ${y + 8}h42M${x + 5} ${y + 17}h42M${x + 5} ${y + 26}h30" stroke="var(--line-grid-decor)" stroke-width="0.7"/></g>`);
  }
  // план решётки
  out.push(`<g class="seq" style="--i:7"><rect x="120" y="500" width="760" height="120" fill="none" stroke="var(--line-structural)" stroke-width="1"/>`);
  for (let c = 0; c <= cols; c++) out.push(`<path d="M${120 + (c * 760) / cols} 500v120" stroke="var(--line-grid-decor)" stroke-width="0.7"/>`);
  for (let r = 0; r <= 3; r++) out.push(`<path d="M120 ${500 + (r * 120) / 3}h760" stroke="var(--line-grid-decor)" stroke-width="0.7"/>`);
  out.push(`<text x="120" y="492" class="ax-label" fill="var(--fg-secondary)">${ru ? "ПЛАН РЕШЁТКИ 1:5000" : "GRID PLAN 1:5000"}</text></g>`);
  out.push(legendBlock(ru ? ["ПЛАТФОРМА", "КОЛОННА", "РАСКОС", "КАПСУЛА", "ПЛАН"] : ["PLATFORM", "COLUMN", "BRACE", "CAPSULE", "PLAN"]));
  out.push(noteBlock(ru ? ["СВОБОДНЫЙ ПЛАН", "НЕСУЩАЯ РЕШЁТКА", "КАПСУЛЫ СЪЁМНЫЕ", "РАЗМЕРЫ УСЛОВНЫЕ"] : ["FREE PLAN", "LOAD-BEARING GRID", "DEMOUNTABLE CAPSULES", "DIMENSIONS SCHEMATIC"]));
  return svgOpen("bld-spatial", ru ? "Пространственный город: решётка и капсулы" : "Spatial city: grid and capsules") + out.join("") + scan() + `</svg>`;
}

/** Башня III Интернационала (Татлин): спираль, объёмы, разрез, узлы. */
export function tatlinTower(lang = "ru", links = []) {
  const ru = lang === "ru";
  const out = [];
  const cx = 520, top = 110, bottom = 620, tilt = 0.5;
  const ax = (t) => cx + (t - 0.5) * 300 * tilt;
  out.push(gridBubbles([200, 400, 600, 800, 1000, 1200, 1400]));
  out.push(`<path d="M60 620H1180" stroke="var(--fg-primary)" stroke-width="2.6"/>`);
  out.push(`<path d="M${ax(0)} 620L${ax(1)} ${top}" stroke="var(--fg-primary)" stroke-width="3"/>`);
  // двойная спираль
  for (let t = 0; t < 2; t++) {
    for (let turn = 0; turn < 4; turn++) {
      const pts = [];
      for (let i = 0; i <= 60; i++) {
        const u = i / 60, y = bottom - (bottom - top) * u;
        const a = (u * 4 - turn) * Math.PI * 2 + t * Math.PI;
        pts.push(`${(ax(u) + Math.cos(a) * 90).toFixed(1)} ${(y + Math.sin(a) * 22).toFixed(1)}`);
      }
      out.push(`<g class="seq" style="--i:${turn * 2 + t}"><path d="M${pts.join(" L")}" fill="none" stroke="var(--fg-primary)" stroke-width="${t ? 1 : 1.8}" stroke-opacity=".9"/></g>`);
    }
  }
  // поперечные связи спирали
  const rungs = [];
  for (let t = 0; t < 2; t++) for (let turn = 0; turn < 4; turn++) for (let i = 0; i <= 20; i++) {
    const u = i / 20, y = bottom - (bottom - top) * u;
    const a = (u * 4 - turn) * Math.PI * 2 + t * Math.PI;
    rungs.push(`M${(ax(u) + Math.cos(a) * 90).toFixed(1)} ${(y + Math.sin(a) * 22).toFixed(1)}L${ax(u).toFixed(1)} ${y.toFixed(1)}`);
  }
  out.push(`<g class="seq" style="--i:6"><path d="${rungs.join(" ")}" stroke="var(--line-structural)" stroke-width="0.6" opacity=".8"/></g>`);
  // решётка-обойма
  const lattice = [];
  for (let i = 0; i < 64; i++) {
    const u = i / 63, y = bottom - (bottom - top) * u;
    lattice.push(`M${(ax(u) - 96).toFixed(1)} ${y.toFixed(1)}L${(ax(u) + 96).toFixed(1)} ${y.toFixed(1)}`);
    if (i < 63) {
      const u2 = (i + 1) / 63, y2 = bottom - (bottom - top) * u2;
      lattice.push(`M${(ax(u) - 96).toFixed(1)} ${y.toFixed(1)}L${(ax(u2) + 96).toFixed(1)} ${y2.toFixed(1)}`);
    }
  }
  out.push(`<g class="seq" style="--i:8"><path d="${lattice.join(" ")}" stroke="var(--line-grid-decor)" stroke-width="0.6"/></g>`);
  // четыре объёма
  const vols = [
    ["CUBE", 0.22, "rect"], ["PYRAMID", 0.42, "pyr"], ["CYLINDER", 0.62, "cyl"], ["HEMISPHERE", 0.8, "hemi"],
  ];
  vols.forEach(([name, u, kind], i) => {
    const y = bottom - (bottom - top) * u, x = ax(u);
    out.push(`<g class="seq pulse" style="--i:${i}">`);
    if (kind === "rect") out.push(`<rect x="${x - 34}" y="${y - 34}" width="68" height="68" fill="var(--bg)" stroke="var(--accent-primary)" stroke-width="1.6"/>`);
    if (kind === "pyr") out.push(`<path d="M${x - 36} ${y + 34}L${x} ${y - 40}L${x + 36} ${y + 34}Z" fill="var(--bg)" stroke="var(--accent-primary)" stroke-width="1.6"/>`);
    if (kind === "cyl") out.push(`<rect x="${x - 30}" y="${y - 30}" width="60" height="60" rx="0" fill="var(--bg)" stroke="var(--accent-primary)" stroke-width="1.6"/><ellipse cx="${x}" cy="${y - 30}" rx="30" ry="8" fill="none" stroke="var(--accent-primary)" stroke-width="1.2"/>`);
    if (kind === "hemi") out.push(`<path d="M${x - 34} ${y + 30}A34 34 0 0 1 ${x + 34} ${y + 30}Z" fill="var(--bg)" stroke="var(--accent-primary)" stroke-width="1.6"/>`);
    out.push(`<path d="M${x + 38} ${y} H${x + 92}" stroke="var(--line-structural)" stroke-width="0.8"/><circle cx="${x + 38}" cy="${y}" r="2" fill="var(--accent-primary)"/>`);
    out.push(`<text x="${x + 98}" y="${y + 4}" class="ax-label" fill="var(--accent-primary)">${name}</text></g>`);
  });
  // размерная цепочка по высоте
  const vdim = [];
  for (let i = 0; i <= 8; i++) {
    const y = bottom - ((bottom - top) * i) / 8;
    vdim.push(`M${ax(0) - 150} ${y.toFixed(1)}l14 0`);
    if (i < 8) vdim.push(`M${ax(0) - 143} ${y.toFixed(1)}v${(-(bottom - top) / 8).toFixed(1)}`);
  }
  out.push(`<g class="seq" style="--i:7"><path d="${vdim.join(" ")}" stroke="var(--line-structural)" stroke-width="0.8"/></g>`);
  // разрез башни
  out.push(`<g class="seq" style="--i:9"><rect x="1240" y="150" width="300" height="420" fill="none" stroke="var(--line-structural)" stroke-width="1"/>`);
  for (let i = 1; i < 29; i++) out.push(`<path d="M1240 ${150 + i * 15}h300" stroke="var(--line-grid-decor)" stroke-width="0.6"/>`);
  out.push(`<path d="M1240 570V150l300 0" stroke="var(--fg-primary)" stroke-width="2"/>`);
  out.push(`<text x="1240" y="142" class="ax-label" fill="var(--fg-secondary)">${ru ? "РАЗРЕЗ 1:1000" : "SECTION 1:1000"}</text></g>`);
  // узлы связи
  const n = Math.max(links.length, 3);
  for (let i = 0; i < n; i++) {
    const l = links[i], y = 180 + i * 120;
    if (l) out.push(`<a href="${l.href}" rel="noopener" class="seq" style="--i:${i}" aria-label="${l.label}"><rect x="60" y="${y}" width="150" height="34" fill="var(--accent-primary)" fill-opacity=".14" stroke="var(--accent-primary)" stroke-width="1.6"/><text x="70" y="${y + 21}" class="ax-label" fill="var(--accent-primary)">${escape(l.label)}</text></a>`);
  }
  out.push(legendBlock(ru ? ["СПИРАЛЬ", "ОБОЙМА", "ОБЪЁМЫ", "РАЗРЕЗ", "УЗЛЫ"] : ["SPIRAL", "LATTICE", "VOLUMES", "SECTION", "NODES"], 1240, 600));
  out.push(noteBlock(ru ? ["НАКЛОН 23,5°", "ДВОЙНАЯ СПИРАЛЬ", "ОБЪЁМЫ ВРАЩАЮТСЯ", "РАЗМЕРЫ УСЛОВНЫЕ"] : ["TILT 23.5°", "DOUBLE HELIX", "ROTATING VOLUMES", "DIMENSIONS SCHEMATIC"]));
  return svgOpen("bld-tatlin", ru ? "Башня III Интернационала: спираль и объёмы" : "Tatlin tower: helix and volumes") + out.join("") + scan() + `</svg>`;
}
