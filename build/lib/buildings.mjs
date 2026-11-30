// Генератор построек: у каждой страницы и проекта своя архитектура.
// Все элементы — в группах b-mass / b-grid / b-detail / b-anno, чтобы их можно было оживлять.
import { escape } from "./html.mjs";

const VB = { w: 900, h: 620 };

function seedRand(seed) {
  let s = 0;
  for (let i = 0; i < seed.length; i++) s = (s * 31 + seed.charCodeAt(i)) % 100000;
  return () => ((s = (s * 9301 + 49297) % 233280) / 233280);
}

const head = (title, id) =>
  `<svg class="bld" viewBox="0 0 ${VB.w} ${VB.h}" role="img" aria-labelledby="${id}" xmlns="http://www.w3.org/2000/svg"><title id="${id}">${escape(title)}</title>`;

const scanline = () =>
  `<g class="b-scan" aria-hidden="true"><path d="M40 0 L860 0" stroke="var(--accent-primary)" stroke-width="1" stroke-opacity=".5"/></g>`;

/** Ступенчатая башня (Феррис): террасы, оконные сетки, лестницы. */
export function ziggurat(seed = "about", label = "Разрез опыта") {
  const r = seedRand(seed);
  const out = [];
  const cx = 450, base = 560;
  let w = 520, y = base;
  for (let i = 0; i < 5; i++) {
    const h = 58 + i * 6;
    out.push(`<g class="b-floor" style="--i:${i}">`);
    out.push(`<rect x="${cx - w / 2}" y="${y - h}" width="${w}" height="${h}" fill="var(--bg)" stroke="var(--fg-primary)" stroke-width="${i === 0 ? 3 : 2}"/>`);
    for (let x = cx - w / 2 + 12; x < cx + w / 2 - 8; x += 16) {
      out.push(`<path d="M${x} ${y - h + 8}v${h - 16}" stroke="var(--line-structural)" stroke-width="0.7"/>`);
    }
    for (let yy = y - h + 12; yy < y - 6; yy += 14) {
      out.push(`<path d="M${cx - w / 2 + 6} ${yy}h${w - 12}" stroke="var(--line-grid-decor)" stroke-width="0.6"/>`);
    }
    out.push(`</g>`);
    y -= h;
    w *= 0.78;
  }
  // лестницы по бокам
  for (let i = 0; i < 3; i++) {
    const sx = cx - 300 - i * 40, sy = base - 10 - i * 8;
    for (let k = 0; k < 9; k++) out.push(`<path d="M${sx + k * 5} ${sy - k * 5}h12" stroke="var(--fg-secondary)" stroke-width="1"/>`);
  }
  // шпиль
  out.push(`<path d="M${cx} ${y} L${cx} ${y - 90}" stroke="var(--fg-primary)" stroke-width="2"/>`);
  out.push(`<circle class="b-node" style="--i:1" cx="${cx}" cy="${y - 96}" r="4" fill="var(--accent-primary)"/>`);
  return head(label, `bld-${seed}`) + `<g class="b-mass">${out.join("")}</g>` + scanline() + `</svg>`;
}

/** Кристалл Таута: огранённая призма со шпилем. */
export function crystal(seed = "crystal", label = "Кристалл") {
  const out = [];
  const cx = 450, base = 540, h = 380, w = 150;
  out.push(`<g class="b-mass"><path d="M${cx - w} ${base} L${cx - w * 0.55} ${base - h} L${cx} ${base - h - 74} L${cx + w * 0.55} ${base - h} L${cx + w} ${base} Z" fill="none" stroke="var(--fg-primary)" stroke-width="2.6"/>`);
  for (let i = 1; i < 12; i++) {
    const t = i / 12;
    const yy = base - h * t;
    const ww = w * (1 - t * 0.45);
    out.push(`<path d="M${cx - ww} ${yy} L${cx + ww} ${yy}" stroke="var(--line-structural)" stroke-width="0.7"/>`);
  }
  for (let i = -3; i <= 3; i++) {
    out.push(`<path d="M${cx + i * w * 0.25} ${base} L${cx + i * w * 0.14} ${base - h - 70}" stroke="var(--line-structural)" stroke-width="0.7"/>`);
  }
  out.push(`</g>`);
  for (let i = 0; i < 10; i++) {
    out.push(`<path class="b-detail" style="--i:${i}" d="M${cx - 120 + i * 26} ${base - 30} L${cx - 60 + i * 12} ${base - h + 10}" stroke="var(--line-grid-decor)" stroke-width="0.6"/>`);
  }
  out.push(`<g class="b-node" style="--i:2"><circle cx="${cx}" cy="${base - h - 78}" r="5" fill="var(--accent-primary)"/></g>`);
  return head(label, `bld-${seed}`) + out.join("") + scanline() + `</svg>`;
}

/** Геодезический купол (Фуллер): сетка треугольников на основании. */
export function dome(seed = "dome", label = "Купол") {
  const out = [];
  const cx = 450, cy = 430, R = 230;
  out.push(`<g class="b-mass"><path d="M${cx - R} ${cy} A${R} ${R} 0 0 1 ${cx + R} ${cy}" fill="none" stroke="var(--fg-primary)" stroke-width="3"/>`);
  out.push(`<path d="M${cx - R} ${cy} L${cx + R} ${cy}" stroke="var(--fg-primary)" stroke-width="2"/>`);
  out.push(`</g>`);
  const rings = 6, spokes = 18;
  for (let i = 1; i <= rings; i++) {
    const a = (i / rings) * (Math.PI / 2);
    const y = cy - Math.sin(a) * R, rx = Math.cos(a) * R;
    out.push(`<g class="b-floor" style="--i:${i}"><ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="${rx * 0.16}" fill="none" stroke="var(--line-structural)" stroke-width="0.8"/></g>`);
  }
  for (let s = 0; s < spokes; s++) {
    const a = (s / spokes) * Math.PI;
    out.push(`<path d="M${cx + Math.cos(a) * R} ${cy - 2} A${R} ${R} 0 0 1 ${cx - Math.cos(a) * R} ${cy - 2}" fill="none" stroke="var(--line-grid-decor)" stroke-width="0.6"/>`);
  }
  for (let i = 0; i < 26; i++) {
    const a = Math.PI + (i / 25) * Math.PI;
    out.push(`<g class="b-node" style="--i:${i % 7}"><circle cx="${cx + Math.cos(a) * R}" cy="${cy + Math.sin(a) * R}" r="2.6" fill="var(--fg-secondary)"/></g>`);
  }
  return head(label, `bld-${seed}`) + out.join("") + scanline() + `</svg>`;
}

/** Пространственная решётка (Фридман/Ваксман): каркас с капсулами. */
export function grid(seed = "grid", label = "Пространственная решётка", capsules = 24) {
  const r = seedRand(seed);
  const out = [];
  const cols = 6, rows = 4, x0 = 90, y0 = 130, dx = 120, dy = 96;
  out.push(`<g class="b-mass">`);
  for (let c = 0; c < cols; c++) out.push(`<path d="M${x0 + c * dx} ${y0} v${rows * dy}" stroke="var(--line-structural)" stroke-width="1"/>`);
  for (let rr = 0; rr <= rows; rr++) out.push(`<path d="M${x0} ${y0 + rr * dy} h${(cols - 1) * dx}" stroke="var(--line-structural)" stroke-width="1"/>`);
  out.push(`</g>`);
  for (let i = 0; i < capsules; i++) {
    const c = Math.floor(r() * (cols - 1)), rr = Math.floor(r() * rows);
    const x = x0 + c * dx + 14, y = y0 + rr * dy + 20;
    out.push(`<g class="b-floor" style="--i:${i % 12}"><rect x="${x}" y="${y}" width="72" height="38" fill="var(--surface)" stroke="var(--fg-primary)" stroke-width="1.4"/>`);
    out.push(`<path d="M${x + 6} ${y + 8} h60 M${x + 6} ${y + 18} h60 M${x + 6} ${y + 28} h44" stroke="var(--line-grid-decor)" stroke-width="0.7"/></g>`);
  }
  out.push(`<g class="b-node" style="--i:3"><circle cx="${x0}" cy="${y0}" r="4" fill="var(--accent-primary)"/></g>`);
  return head(label, `bld-${seed}`) + out.join("") + scanline() + `</svg>`;
}

/** Спираль Татлина: наклонная ось с витками. */
export function spiral(seed = "spiral", label = "Спираль") {
  const out = [];
  const cx = 450, top = 90, bottom = 560, tilt = 0.42;
  const ax = (t) => cx + (t - 0.5) * 260 * tilt;
  out.push(`<g class="b-mass"><path d="M${ax(0)} ${bottom} L${ax(1)} ${top}" stroke="var(--fg-primary)" stroke-width="2.4"/></g>`);
  const turns = 5, steps = 90;
  for (let t = 0; t <= turns; t++) {
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const u = i / steps, y = bottom - (bottom - top) * u;
      const a = (u * turns - t) * Math.PI * 2;
      pts.push(`${(ax(u) + Math.cos(a) * 70).toFixed(1)} ${(y + Math.sin(a) * 18).toFixed(1)}`);
    }
    out.push(`<path class="b-floor" style="--i:${t}" d="M${pts.join(" L")}" fill="none" stroke="var(--fg-primary)" stroke-width="${t % 2 ? 1 : 1.6}" stroke-opacity=".9"/>`);
  }
  for (let i = 0; i < 6; i++) {
    const u = i / 5, y = bottom - (bottom - top) * u;
    out.push(`<g class="b-node" style="--i:${i}"><rect x="${ax(u) - 26}" y="${y - 14}" width="52" height="28" fill="none" stroke="var(--accent-primary)" stroke-width="1"/></g>`);
  }
  return head(label, `bld-${seed}`) + out.join("") + scanline() + `</svg>`;
}

/**
 * Скайлайн реестра: по башне на проект, высота — от числовой метрики.
 * Высота нормализуется по максимуму; если числа нет — базовая высота.
 */
export function skyline(projects, lang = "ru", label = "Скайлайн проектов") {
  const vals = projects.map((p) => {
    const raw = (p.metrics || [])[0]?.value || "";
    const num = parseFloat(String(raw).replace(/[^\d.,]/g, "").replace(",", "."));
    return Number.isFinite(num) && num > 0 ? num : 1;
  });
  const max = Math.max(...vals, 1);
  const n = projects.length;
  const dv = VB.w / (n + 1);
  const out = [];
  projects.forEach((p, i) => {
    const x = dv * (i + 1);
    const h = 90 + (vals[i] / max) * 320;
    const w = 26 + (i % 3) * 6;
    const kind = i % 3;
    out.push(`<g class="b-floor" style="--i:${i}">`);
    if (kind === 0) {
      out.push(`<rect x="${(x - w / 2).toFixed(1)}" y="${(560 - h).toFixed(1)}" width="${w}" height="${h.toFixed(1)}" fill="var(--bg)" stroke="var(--fg-primary)" stroke-width="1.6"/>`);
      out.push(`<rect x="${(x - w / 3).toFixed(1)}" y="${(560 - h - 26).toFixed(1)}" width="${((w * 2) / 3).toFixed(1)}" height="26" fill="var(--bg)" stroke="var(--fg-primary)" stroke-width="1.4"/>`);
    } else if (kind === 1) {
      out.push(`<path d="M${(x - w / 2).toFixed(1)} 560 L${(x - w / 2).toFixed(1)} ${(560 - h * 0.78).toFixed(1)} L${x.toFixed(1)} ${(560 - h).toFixed(1)} L${(x + w / 2).toFixed(1)} ${(560 - h * 0.78).toFixed(1)} L${(x + w / 2).toFixed(1)} 560 Z" fill="var(--bg)" stroke="var(--fg-primary)" stroke-width="1.6"/>`);
    } else {
      out.push(`<rect x="${(x - w / 2).toFixed(1)}" y="${(560 - h * 0.82).toFixed(1)}" width="${w}" height="${(h * 0.82).toFixed(1)}" fill="var(--bg)" stroke="var(--fg-primary)" stroke-width="1.6"/>`);
      out.push(`<path d="M${(x - w / 2).toFixed(1)} ${(560 - h * 0.82).toFixed(1)} L${x.toFixed(1)} ${(560 - h).toFixed(1)} L${(x + w / 2).toFixed(1)} ${(560 - h * 0.82).toFixed(1)}" fill="none" stroke="var(--fg-primary)" stroke-width="1.6"/>`);
    }
    for (let y = 560 - h + 10; y < 552; y += 12) {
      out.push(`<path d="M${(x - w / 2 + 3).toFixed(1)} ${y.toFixed(1)}h${w - 6}" stroke="var(--line-grid-decor)" stroke-width="0.6"/>`);
    }
    out.push(`<text x="${x.toFixed(1)}" y="578" text-anchor="middle" class="ax-label" fill="var(--fg-secondary)">${escape(p.index)}</text>`);
    out.push(`<text x="${x.toFixed(1)}" y="592" text-anchor="middle" class="ax-label" fill="var(--line-structural)" style="font-size:8px">${escape((p.title?.[lang] || p.title?.ru || "").slice(0, 10))}</text>`);
    out.push(`</g>`);
  });
  out.push(`<path d="M20 560 H${VB.w - 20}" stroke="var(--fg-primary)" stroke-width="2"/>`);
  return head(label, "bld-skyline") + out.join("") + scanline() + `</svg>`;
}

/** Выбор типа постройки для проекта — детерминированно от slug. */
export function buildingFor(project, lang) {
  const kinds = ["crystal", "dome", "grid", "spiral", "ziggurat"];
  const k = kinds[project.slug.length % kinds.length];
  const title = project.title?.[lang] || project.title?.ru || project.slug;
  const label = `${lang === "ru" ? "Сооружение проекта" : "Project structure"}: ${title}`;
  if (k === "crystal") return crystal(project.slug, label);
  if (k === "dome") return dome(project.slug, label);
  if (k === "grid") return grid(project.slug, label);
  if (k === "spiral") return spiral(project.slug, label);
  return ziggurat(project.slug, label);
}
