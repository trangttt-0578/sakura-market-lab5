// Soạn tiêu đề, nhãn, nội dung issue từ backlog đã chấm.
const DOMAIN_LABEL = { E11: "đặc thù: 完納奨励金", E03: "đặc thù: 許可/承認", E15: "đặc thù: 許可/承認", E04: "đặc thù: 業務規程" };
const CLARIFY = new Set(["11-11", "12-7", "16-7"]);
const SPEC_FIX = new Set(["16-6"]);

export const LABELS = [
  ["epic", "5319e7", "Epic"],
  ["đặc thù: 完納奨励金", "d93f0b", "Ràng buộc đặc thù: tiền thưởng thanh toán đúng hạn"],
  ["đặc thù: 許可/承認", "b60205", "Ràng buộc đặc thù: 2 cấp tư cách pháp lý"],
  ["đặc thù: 業務規程", "fbca04", "Ràng buộc đặc thù: quy tắc riêng của chợ"],
  ["làm rõ", "0e8a16", "Issue làm rõ với khách / spec"],
  ["sửa spec", "c5def5", "Sửa thiết kế LAB-4"],
];

export function issueLabels(r) {
  const labels = [];
  if (r.domain && DOMAIN_LABEL[r.epic]) labels.push(DOMAIN_LABEL[r.epic]);
  if (CLARIFY.has(r.key)) labels.push("làm rõ");
  if (SPEC_FIX.has(r.key)) labels.push("sửa spec");
  return labels;
}

export const issueTitle = (r) => `[${r.key}] ${r.title}`;
export const epicTitle = (e) => `[${e.key}] Epic — ${e.name}`;

export function issueBody(r, epic, children) {
  const est = r.isParent
    ? `Issue cha đã tách (S${r.skill.s} × C${r.skill.c} = ${r.skill.swp} SWP ≥ 13). **SWP = tổng sub-issue = ${r.rollupSwp}** · **${r.hours} giờ**. Không cộng vào tổng epic.`
    : `S${r.final.s} × C${r.final.c} → **${r.final.swp} SWP** · **${r.hours} giờ**${r.domain ? " (×1,25 ràng buộc đặc thù)" : ""}`;
  const review = r.override
    ? `Skill chấm S${r.skill.s} × C${r.skill.c} = ${r.skill.swp} → **PL chốt ${r.final.swp}**: ${r.override}`
    : `Skill chấm ${r.skill.swp} SWP — PL giữ nguyên (xem reports/swp-report.html).`;
  return [
    `**Epic:** ${epic.key} — ${epic.name}`,
    `**Spec căn cứ (LAB-4):** ${r.spec}`,
    `**Ước lượng:** ${est}`,
    `**Review SWP:** ${review}`,
    `**Lý do chấm:** ${r.why}`,
    `**Người phụ trách (giả định):** ${r.ownerLabel} · **Sprint dự kiến:** Sprint ${r.sprint}`,
    r.parent ? `**Issue cha:** ${r.parent}` : "",
    children.length ? `**Sub-issue:** ${children.map((c) => `${c.key} (${c.final.swp} SWP)`).join(", ")}` : "",
    "",
    "### Định nghĩa xong",
    "- [ ] Đúng spec căn cứ; chỗ nào lệch thì cập nhật spec / PREMISE.md",
    "- [ ] Code + unit test; với RPC: mỗi nhánh quy tắc có ca test trong `verify:db`",
    "- [ ] Lint / typecheck / build xanh trên CI",
    "- [ ] Qua quality gate: AI review đạt **và** người review đạt (theo checklist của issue [16-5])",
    "- [ ] Audit log cho thao tác ghi (nếu có)",
    "",
    "_Backlog sinh từ `backlog/backlog-data.mjs`. Người phụ trách là vai trò giả định._",
  ].filter((l) => l !== "").join("\n");
}

export function epicBody(e, rows) {
  const list = rows.filter((r) => r.epic === e.key && !r.parent)
    .map((r) => `- ${r.key} ${r.title} — ${r.isParent ? `(${r.rollupSwp})` : r.final.swp} SWP`).join("\n");
  return [
    `**Spec LAB-4:** ${e.spec}`,
    e.constraint ? `**Ràng buộc đặc thù:** ${e.constraint}` : "",
    `**Tổng:** ${e.swp} SWP · ${e.hours} giờ · ${e.issueCount} issue`,
    "", "### Issue", list, "",
    "_Epic không mang SWP riêng (tránh cộng hai lần); tổng ở trên lấy từ các issue lá._",
  ].filter((l) => l !== "").join("\n");
}
