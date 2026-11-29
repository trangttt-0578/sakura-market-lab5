// Burndown Sprint 1 (giả lập) từ sprint1Simulation + SWP đã chốt. Xuất JSON + SVG (tự chứa, đọc được ở chế độ sáng/tối).
// Chạy từ gốc repo, sau score-backlog: node backlog/scripts/simulate-sprint-1-burndown.mjs
import fs from "node:fs";
import { sprint1Simulation } from "../backlog-data.mjs";

const scored = JSON.parse(fs.readFileSync("backlog/scored-backlog.json", "utf8"));
const sprintRows = scored.rows.filter((r) => r.sprint === 1 && r.countsInTotal);
const sim = new Map(sprint1Simulation.map(([key, status, day, note]) => [key, { status, day, note }]));
const missing = sprintRows.filter((r) => !sim.has(r.key)).map((r) => r.key);
if (missing.length) throw new Error("Thiếu dữ liệu mô phỏng cho: " + missing.join(", "));

const DAYS = 10;
const dates = ["12/07", "12/08", "12/09", "12/10", "12/11", "12/14", "12/15", "12/16", "12/17", "12/18"];
const planned = sprintRows.reduce((a, r) => a + r.final.swp, 0);
const points = [{ day: 0, label: "Bắt đầu", ideal: planned, actual: planned }];
for (let d = 1; d <= DAYS; d++) {
  const done = sprintRows.filter((r) => sim.get(r.key).day && sim.get(r.key).day <= d).reduce((a, r) => a + r.final.swp, 0);
  points.push({ day: d, label: dates[d - 1], ideal: +(planned - (planned * d) / DAYS).toFixed(1), actual: planned - done });
}
const byStatus = {};
for (const r of sprintRows) {
  const s = sim.get(r.key).status;
  byStatus[s] ??= { count: 0, swp: 0, keys: [] };
  byStatus[s].count++; byStatus[s].swp += r.final.swp; byStatus[s].keys.push(r.key);
}
const out = { iteration: "Sprint 1", period: "2026-12-07 → 2026-12-18 (giả lập)", planned, points, byStatus,
  issues: sprintRows.map((r) => ({ key: r.key, title: r.title, swp: r.final.swp, hours: r.hours, owner: r.owner, ...sim.get(r.key) })) };
fs.writeFileSync("backlog/sprint-1-burndown.json", JSON.stringify(out, null, 1));

// SVG
const W = 720, H = 360, L = 52, R = 20, T = 30, B = 52;
const x = (d) => L + ((W - L - R) * d) / DAYS;
const y = (v) => T + ((H - T - B) * (planned - v)) / planned;
const path = (key) => points.map((p, i) => `${i ? "L" : "M"}${x(p.day).toFixed(1)},${y(p[key]).toFixed(1)}`).join(" ");
const grid = [0, 0.25, 0.5, 0.75, 1].map((f) => {
  const v = Math.round(planned * f);
  return `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" class="g"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
}).join("");
const xl = points.map((p) => `<text x="${x(p.day)}" y="${H - B + 18}" text-anchor="middle">${p.day === 0 ? "D0" : p.label}</text>`).join("");
const dots = points.map((p) => `<circle cx="${x(p.day)}" cy="${y(p.actual)}" r="3.5" class="a"/>`).join("");
const last = points[points.length - 1];
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="system-ui,sans-serif" font-size="12">
<style>text{fill:#444}.g{stroke:#ddd}.i{stroke:#999;stroke-dasharray:6 5;fill:none;stroke-width:2}.l{stroke:#0b5cad;fill:none;stroke-width:3}.a{fill:#0b5cad}
@media (prefers-color-scheme:dark){text{fill:#ccc}.g{stroke:#444}.l{stroke:#7fb3ff}.a{fill:#7fb3ff}}</style>
<rect width="100%" height="100%" fill="none"/>
<text x="${L}" y="18" font-size="14" font-weight="700">Sprint 1 burndown (giả lập) — SWP còn lại</text>
${grid}${xl}
<path d="${path("ideal")}" class="i"/><path d="${path("actual")}" class="l"/>${dots}
<text x="${x(DAYS) - 4}" y="${y(last.actual) - 10}" text-anchor="end" font-weight="700">còn ${last.actual} / ${planned} SWP</text>
<line x1="${L}" x2="${L + 26}" y1="${H - 14}" y2="${H - 14}" class="i"/><text x="${L + 32}" y="${H - 10}">Lý tưởng</text>
<line x1="${L + 110}" x2="${L + 136}" y1="${H - 14}" y2="${H - 14}" class="l"/><text x="${L + 142}" y="${H - 10}">Thực tế (giả lập)</text>
</svg>`;
fs.writeFileSync("reports/sprint-1-burndown.svg", svg);
console.log(`planned=${planned} remaining=${last.actual}`, Object.fromEntries(Object.entries(byStatus).map(([k, v]) => [k, `${v.count} issue / ${v.swp} SWP`])));
console.log(points.map((p) => `${p.label}:${p.ideal}/${p.actual}`).join("  "));
