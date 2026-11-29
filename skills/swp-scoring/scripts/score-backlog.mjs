// Chấm SWP cho backlog: ma trận S×C, quy giờ, kiểm độ hạt, chọn mẫu review, xuất JSON + HTML.
// Chạy từ gốc repo: node skills/swp-scoring/scripts/score-backlog.mjs
import fs from "node:fs";
import { epics, issues, reviewOverrides, team } from "../../../backlog/backlog-data.mjs";
import { renderSwpReportHtml } from "./render-swp-report-html.mjs";

const MATRIX = { 1: [1, 2, 3, 5], 2: [2, 3, 5, 8], 3: [3, 5, 8, 13], 4: [5, 8, 13, 13] };
const HOURS_PER_SWP = 4;
const DOMAIN_FACTOR = 1.25;
const MAX_LEAF_SWP = 8;

const swpOf = (s, c) => MATRIX[s][c - 1];
const hoursOf = (swp, domain) => Math.ceil(swp * HOURS_PER_SWP * (domain ? DOMAIN_FACTOR : 1) * 2) / 2;

const overrides = new Map(reviewOverrides.map(([key, s, c, reason]) => [key, { s, c, reason }]));
const rows = issues.map(([key, epic, title, s, c, owner, sprint, spec, why, domain, parent]) => {
  const ov = overrides.get(key);
  const skillSwp = swpOf(s, c);
  const finalS = ov ? ov.s : s, finalC = ov ? ov.c : c;
  return {
    key, epic, title, owner, ownerLabel: team[owner], sprint, spec, why, domain: !!domain, parent: parent || null,
    skill: { s, c, swp: skillSwp }, final: { s: finalS, c: finalC, swp: swpOf(finalS, finalC) },
    override: ov ? ov.reason : null,
  };
});

// Issue cha (có sub-issue): SWP = tổng con, không tính vào tổng epic
const childrenOf = (key) => rows.filter((r) => r.parent === key);
for (const r of rows) {
  const kids = childrenOf(r.key);
  r.isParent = kids.length > 0;
  if (r.isParent) r.rollupSwp = kids.reduce((a, k) => a + k.final.swp, 0);
  r.countsInTotal = !r.isParent;
  r.hours = r.isParent ? kids.reduce((a, k) => a + hoursOf(k.final.swp, k.domain), 0) : hoursOf(r.final.swp, r.domain);
  r.boardSwp = r.isParent ? r.rollupSwp : r.final.swp;
}

// Kiểm tra
const problems = [];
for (const r of rows) {
  if (!r.spec) problems.push([r.key, "Thiếu spec căn cứ"]);
  if (!r.why) problems.push([r.key, "Thiếu lý do chấm S/C"]);
  if (!r.isParent && r.final.swp > MAX_LEAF_SWP) problems.push([r.key, `Issue lá ${r.final.swp} SWP > ${MAX_LEAF_SWP}: phải tách sub-issue`]);
  if (r.parent && !rows.find((p) => p.key === r.parent)) problems.push([r.key, `Không tìm thấy issue cha ${r.parent}`]);
}

// Chọn mẫu cho người review
const sample = new Map();
const pick = (r, reason) => { if (!sample.has(r.key)) sample.set(r.key, { row: r, reasons: [] }); sample.get(r.key).reasons.push(reason); };
for (const r of rows) {
  if (!r.isParent && r.skill.swp === MAX_LEAF_SWP) pick(r, "8 SWP — sát ngưỡng phải tách");
  if (r.domain && r.skill.c === 4) pick(r, "Ràng buộc đặc thù + C4");
  if ((r.skill.s >= 3 && r.skill.c === 1) || (r.skill.s === 1 && r.skill.c === 4)) pick(r, "S và C lệch nhau");
  if (r.isParent) pick(r, "Issue cha đã tách — kiểm tách đúng chỗ");
}
for (const [ek] of epics) {
  if ([...sample.values()].some((x) => x.row.epic === ek)) continue;
  const top = rows.filter((r) => r.epic === ek && r.countsInTotal).sort((a, b) => b.final.swp - a.final.swp)[0];
  if (top) pick(top, "Epic chưa có mẫu — lấy issue SWP cao nhất");
}

// Tổng theo epic (chỉ issue lá)
const epicTotals = epics.map(([ek, name, spec, constraint]) => {
  const leaf = rows.filter((r) => r.epic === ek && r.countsInTotal);
  return {
    key: ek, name, spec, constraint, issueCount: rows.filter((r) => r.epic === ek).length, leafCount: leaf.length,
    swp: leaf.reduce((a, r) => a + r.final.swp, 0), hours: leaf.reduce((a, r) => a + r.hours, 0),
  };
});
const totals = epicTotals.reduce((a, e) => ({ swp: a.swp + e.swp, hours: a.hours + e.hours }), { swp: 0, hours: 0 });

const result = {
  generatedAt: new Date().toISOString(), rule: { MATRIX, HOURS_PER_SWP, DOMAIN_FACTOR, MAX_LEAF_SWP },
  rows, epicTotals, totals, problems, sample: [...sample.values()].map((x) => ({ key: x.row.key, reasons: x.reasons })),
};
fs.writeFileSync("backlog/scored-backlog.json", JSON.stringify(result, null, 1));
fs.writeFileSync("reports/swp-report.html", renderSwpReportHtml(result));
console.log(`issues=${rows.length} leaf=${rows.filter((r) => r.countsInTotal).length} SWP=${totals.swp} hours=${totals.hours}`);
console.log(`sample=${sample.size} overrides=${overrides.size} problems=${problems.length}`);
for (const p of problems) console.log("  PROBLEM", p.join(" — "));
