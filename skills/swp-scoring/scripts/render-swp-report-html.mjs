// Dựng báo cáo HTML tự chứa (không thư viện ngoài) từ kết quả chấm SWP.
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
const fmt = (n) => Number(n).toLocaleString("en-US", { maximumFractionDigits: 1 });

function sampleTable(result) {
  const byKey = new Map(result.rows.map((r) => [r.key, r]));
  const body = result.sample.map(({ key, reasons }) => {
    const r = byKey.get(key);
    const changed = r.override ? "changed" : "";
    return `<tr class="${changed}"><td><b>${esc(r.key)}</b></td><td>${esc(r.title)}</td><td>${esc(reasons.join("; "))}</td>
      <td class="num">S${r.skill.s} × C${r.skill.c} → <b>${r.skill.swp}</b></td>
      <td class="num">${r.override ? `S${r.final.s} × C${r.final.c} → <b>${r.final.swp}</b>` : `giữ <b>${r.final.swp}</b>`}</td>
      <td>${esc(r.override || "Đồng ý với skill: " + r.why)}</td></tr>`;
  }).join("");
  return `<table><thead><tr><th>Issue</th><th>Tiêu đề</th><th>Vì sao chọn</th><th>Skill chấm</th><th>Người chốt</th><th>Lý do</th></tr></thead><tbody>${body}</tbody></table>`;
}

function epicTable(result) {
  const body = result.epicTotals.map((e) => `<tr><td><b>${e.key}</b> ${esc(e.name)}</td><td class="num">${e.issueCount}</td>
    <td class="num">${e.swp}</td><td class="num">${fmt(e.hours)}</td><td>${esc(e.constraint || "")}</td></tr>`).join("");
  return `<table><thead><tr><th>Epic</th><th>Số issue</th><th>Tổng SWP</th><th>Tổng giờ</th><th>Ràng buộc đặc thù</th></tr></thead>
    <tbody>${body}<tr class="total"><td>Tổng</td><td class="num">${result.rows.length}</td><td class="num">${result.totals.swp}</td><td class="num">${fmt(result.totals.hours)}</td><td></td></tr></tbody></table>`;
}

function allTable(result) {
  const body = result.rows.map((r) => `<tr${r.isParent ? ' class="parent"' : ""}><td>${esc(r.key)}</td><td>${esc(r.epic)}</td>
    <td>${r.parent ? "↳ " : ""}${esc(r.title)}${r.domain ? ' <span class="tag">đặc thù</span>' : ""}</td>
    <td class="num">S${r.final.s}×C${r.final.c}</td><td class="num">${r.isParent ? `(${r.rollupSwp})` : r.final.swp}</td>
    <td class="num">${fmt(r.hours)}</td><td>${esc(r.ownerLabel)}</td><td class="num">${r.sprint}</td><td>${esc(r.spec)}</td></tr>`).join("");
  return `<table class="small"><thead><tr><th>Key</th><th>Epic</th><th>Tiêu đề</th><th>S×C</th><th>SWP</th><th>Giờ</th><th>Phụ trách (giả định)</th><th>Sprint</th><th>Spec căn cứ</th></tr></thead><tbody>${body}</tbody></table>`;
}

export function renderSwpReportHtml(result) {
  const m = result.rule.MATRIX;
  const matrix = `<table class="matrix"><tr><th></th><th>C1</th><th>C2</th><th>C3</th><th>C4</th></tr>${[1, 2, 3, 4]
    .map((s) => `<tr><th>S${s}</th>${m[s].map((v) => `<td class="${v >= 13 ? "split" : ""}">${v}</td>`).join("")}</tr>`).join("")}</table>`;
  const problems = result.problems.length
    ? `<ul class="bad">${result.problems.map((p) => `<li>${esc(p[0])} — ${esc(p[1])}</li>`).join("")}</ul>`
    : `<p class="ok">Không có lỗi: mọi issue có spec căn cứ + lý do chấm; không issue lá nào vượt ${result.rule.MAX_LEAF_SWP} SWP.</p>`;
  const changed = result.rows.filter((r) => r.override).length;
  return `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Báo cáo chấm SWP</title><style>
:root{--fg:#1d1d1f;--muted:#666;--line:#ddd;--bg:#fff;--accent:#0b5cad;--warn:#fff4d6;--bad:#b3261e;--ok:#1e7d32}
@media (prefers-color-scheme:dark){:root{--fg:#eee;--muted:#aaa;--line:#444;--bg:#18181a;--accent:#7fb3ff;--warn:#3a3214}}
body{font:14px/1.55 system-ui,"Noto Sans JP","Segoe UI",sans-serif;color:var(--fg);background:var(--bg);margin:0;padding:24px 16px;max-width:1200px;margin:auto}
h1{font-size:22px;margin:0 0 4px}h2{font-size:17px;margin:28px 0 8px;border-bottom:2px solid var(--accent);padding-bottom:4px}
.meta{color:var(--muted)}table{border-collapse:collapse;width:100%;margin:8px 0}th,td{border:1px solid var(--line);padding:5px 7px;vertical-align:top;text-align:left}
th{background:rgba(11,92,173,.08)}.num{text-align:right;white-space:nowrap}.small{font-size:12.5px}tr.changed td{background:var(--warn)}
tr.parent td{color:var(--muted);font-style:italic}tr.total td{font-weight:700}.matrix{width:auto}.matrix td{text-align:center;width:48px}
.split{color:var(--bad);font-weight:700}.tag{font-size:11px;border:1px solid var(--accent);color:var(--accent);border-radius:8px;padding:0 6px}
.bad{color:var(--bad)}.ok{color:var(--ok)}.wrap{overflow-x:auto}.kpi{display:flex;gap:12px;flex-wrap:wrap}.kpi div{border:1px solid var(--line);border-radius:8px;padding:8px 14px}
.kpi b{display:block;font-size:20px}</style></head><body>
<h1>Báo cáo chấm SWP — backlog LAB-5 (Product A)</h1>
<p class="meta">Skill: <code>skills/swp-scoring</code> · Sinh lúc ${esc(result.generatedAt)} · Nguồn: <code>backlog/backlog-data.mjs</code></p>
<div class="kpi"><div><b>${result.rows.length}</b>issue (kể cả cha)</div><div><b>${result.rows.filter((r) => r.countsInTotal).length}</b>issue tính điểm</div>
<div><b>${result.totals.swp}</b>SWP</div><div><b>${fmt(result.totals.hours)}</b>giờ</div><div><b>${result.sample.length}</b>issue mẫu</div><div><b>${changed}</b>issue người review sửa</div></div>
<h2>1. Quy tắc</h2>${matrix}
<p>Giờ = SWP × ${result.rule.HOURS_PER_SWP}h × hệ số (${result.rule.DOMAIN_FACTOR} nếu gắn cờ đặc thù), làm tròn lên 0,5h. Issue lá tối đa ${result.rule.MAX_LEAF_SWP} SWP; 13 = phải tách. Issue cha (in nghiêng) hiện SWP tổng con trong ngoặc và không cộng vào tổng epic.</p>
<h2>2. Kiểm tra tự động</h2>${problems}
<h2>3. Issue mẫu cho người review</h2><p class="meta">Dòng tô vàng = người review đã sửa điểm của skill.</p><div class="wrap">${sampleTable(result)}</div>
<h2>4. Tổng theo epic</h2><div class="wrap">${epicTable(result)}</div>
<h2>5. Toàn bộ issue</h2><div class="wrap">${allTable(result)}</div>
</body></html>`;
}
