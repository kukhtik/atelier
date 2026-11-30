// Лист проекта для досье: фасад, разрез, план, спецификация.
import { escape } from "./html.mjs";

export function projectSheet(project, lang = "ru") {
  const ru = lang === "ru";
  const slug = project.slug || "project";
  const title = project.title?.[lang] || project.title?.ru || slug;
  const kind = ["spire", "dome", "frame", "helix"][slug.length % 4];
  const W = 900, H = 560, GY = 380;
  const o = [];
  const idx = project.index || "01";
  const frame = (x, y, w, h, label) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="var(--line-structural)" stroke-width="1" stroke-dasharray="8 4"/><text x="${x + 4}" y="${y - 6}" class="ax-label" fill="var(--fg-secondary)">${escape(label)}</text>`;

  o.push(`<text x="20" y="34" class="ax-title" fill="var(--fg-primary)">${escape(String(idx))} · ${escape(title)}</text>`);
  o.push(`<text x="20" y="52" class="ax-label" fill="var(--fg-secondary)">${ru ? "ФАСАД · РАЗРЕЗ · ПЛАН · СПЕЦИФИКАЦИЯ" : "ELEVATION · SECTION · PLAN · SPEC"}</text>`);

  o.push(`<path d="M20 ${GY}H620" stroke="var(--fg-primary)" stroke-width="2.4"/>`);
  for (let x = 28; x < 620; x += 12) o.push(`<path d="M${x} ${GY}l-6 6" stroke="var(--line-structural)" stroke-width="0.7"/>`);

  const cx = 300;
  if (kind === "spire") {
    o.push(`<g class="seq" style="--i:0"><path d="M${cx - 70} ${GY}L${cx - 46} 90L${cx} 60L${cx + 46} 90L${cx + 70} ${GY}Z" fill="var(--bg)" stroke="var(--fg-primary)" stroke-width="2.6"/>`);
    for (let i = 1; i < 14; i++) {
      const t = i / 14, y = GY - (GY - 90) * t, w = 70 - 24 * t;
      o.push(`<path d="M${(cx - w).toFixed(1)} ${y.toFixed(1)}H${(cx + w).toFixed(1)}" stroke="var(--line-structural)" stroke-width="${i % 3 ? 0.7 : 1.1}"/>`);
    }
    for (let i = -2; i <= 2; i++) o.push(`<path d="M${cx + i * 22} ${GY}L${cx + i * 10} 74" stroke="var(--line-structural)" stroke-width="0.7"/>`);
    o.push(`</g>`);
  } else if (kind === "dome") {
    o.push(`<g class="seq" style="--i:0"><path d="M${cx - 110} ${GY}A110 110 0 0 1 ${cx + 110} ${GY}Z" fill="var(--bg)" stroke="var(--fg-primary)" stroke-width="2.6"/>`);
    for (let i = 1; i <= 6; i++) {
      const a = (i / 6) * (Math.PI / 2);
      o.push(`<ellipse cx="${cx}" cy="${(GY - Math.sin(a) * 110).toFixed(1)}" rx="${(Math.cos(a) * 110).toFixed(1)}" ry="${(Math.cos(a) * 18).toFixed(1)}" fill="none" stroke="var(--line-structural)" stroke-width="0.8"/>`);
    }
    for (let s = 0; s < 12; s++) {
      const a = Math.PI + (s / 11) * Math.PI;
      o.push(`<path d="M${(cx + Math.cos(a) * 110).toFixed(1)} ${(GY + Math.sin(a) * 110).toFixed(1)}L${cx} ${GY}" stroke="var(--line-grid-decor)" stroke-width="0.6"/>`);
    }
    o.push(`</g>`);
  } else if (kind === "frame") {
    o.push(`<g class="seq" style="--i:0"><rect x="${cx - 90}" y="110" width="180" height="${GY - 110}" fill="var(--bg)" stroke="var(--fg-primary)" stroke-width="2.6"/>`);
    for (let x = cx - 90; x <= cx + 90; x += 30) o.push(`<path d="M${x} 110v${GY - 110}" stroke="var(--line-structural)" stroke-width="0.9"/>`);
    for (let y = 110; y <= GY; y += 26) o.push(`<path d="M${cx - 90} ${y}h180" stroke="var(--line-structural)" stroke-width="0.9"/>`);
    for (let i = 0; i < 28; i++) {
      const x = cx - 85 + (i % 6) * 30, y = 120 + Math.floor(i / 6) * 26;
      o.push(`<rect x="${x}" y="${y}" width="20" height="16" fill="none" stroke="var(--line-grid-decor)" stroke-width="0.7"/>`);
    }
    o.push(`</g>`);
  } else {
    o.push(`<g class="seq" style="--i:0"><path d="M${cx} ${GY}L${cx} 110" stroke="var(--fg-primary)" stroke-width="2.6"/>`);
    for (let t = 0; t < 6; t++) {
      const pts = [];
      for (let i = 0; i <= 40; i++) {
        const u = i / 40, y = GY - (GY - 110) * u, a = (u * 5 - t) * Math.PI * 2;
        pts.push(`${(cx + Math.cos(a) * 64).toFixed(1)} ${(y + Math.sin(a) * 14).toFixed(1)}`);
      }
      o.push(`<path d="M${pts.join(" L")}" fill="none" stroke="var(--fg-primary)" stroke-width="${t % 2 ? 0.9 : 1.5}"/>`);
    }
    o.push(`</g>`);
  }

  o.push(`<g stroke="var(--fg-primary)" stroke-width="1.8" fill="none"><circle cx="80" cy="${GY - 22}" r="3"/><path d="M80 ${GY - 19}L80 ${GY - 11}M80 ${GY - 11}L76 ${GY}M80 ${GY - 11}L84 ${GY}M76 ${GY - 15}L84 ${GY - 15}"/></g>`);

  o.push(frame(650, 90, 230, 290, ru ? "РАЗРЕЗ 1:200" : "SECTION 1:200"));
  for (let f = 0; f < 10; f++) {
    const y = 370 - f * 28;
    o.push(`<g class="seq" style="--i:${f}"><path d="M666 ${y}H864" stroke="var(--fg-primary)" stroke-width="${f % 3 ? 1 : 2}"/>`);
    o.push(`<path d="M666 ${y + 7}H864" stroke="var(--line-structural)" stroke-width="0.6"/></g>`);
  }
  o.push(`<path d="M666 370V378M864 370V378" stroke="var(--line-structural)" stroke-width="1"/>`);

  o.push(frame(650, 410, 230, 130, ru ? "ПЛАН 1:400" : "PLAN 1:400"));
  o.push(`<rect x="670" y="428" width="190" height="96" fill="none" stroke="var(--fg-primary)" stroke-width="1.6"/>`);
  for (let i = 1; i < 5; i++) o.push(`<path d="M${670 + i * 38} 428v96" stroke="var(--line-structural)" stroke-width="0.7"/>`);
  for (let i = 0; i < 5; i++) o.push(`<path d="M${670 + i * 38 + 8} 470a8 8 0 0 1 16 0" fill="none" stroke="var(--line-structural)" stroke-width="0.7"/>`);

  const rows = [
    ["01", ru ? "КОРПУС" : "MASS", "1", kind.toUpperCase()],
    ["02", ru ? "ЭТАЖЕЙ" : "FLOORS", String(project.metrics?.length ? 4 + project.metrics.length : 6), "—"],
    ["03", ru ? "МАСШТАБ" : "SCALE", "—", "1:200"],
    ["04", ru ? "СТАТУС" : "STATUS", "—", String(project.status || "—").toUpperCase()],
  ];
  const sx = 650, sy = 58;
  o.push(`<g class="seq" style="--i:2"><rect x="${sx}" y="${sy}" width="230" height="${19 * 5}" fill="none" stroke="var(--line-structural)" stroke-width="1"/>`);
  rows.forEach((r, ri) => {
    o.push(`<path d="M${sx} ${sy + 19 * (ri + 1)}H${sx + 230}" stroke="var(--line-grid-decor)" stroke-width="0.7"/>`);
    o.push(`<text x="${sx + 4}" y="${sy + 19 * ri + 13}" class="ax-label" fill="var(--fg-secondary)">${escape(r[0])} ${escape(r[1])}</text>`);
    o.push(`<text x="${sx + 170}" y="${sy + 19 * ri + 13}" class="ax-label" fill="var(--fg-primary)">${escape(r[2] + " " + r[3])}</text>`);
  });
  o.push(`</g>`);

  o.push(`<g class="scanline" aria-hidden="true"><path d="M10 0H890" stroke="var(--accent-primary)" stroke-width="2" stroke-opacity=".85"/></g>`);
  return `<svg class="bld project-sheet" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="ps-${slug}" xmlns="http://www.w3.org/2000/svg"><title id="ps-${slug}">${escape(title)}</title>${o.join("")}</svg>`;
}
