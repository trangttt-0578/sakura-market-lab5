// Sinh các bảng số liệu và chèn vào file Markdown ở gốc repo, giữa <!-- TABLE:tên --> và <!-- /TABLE:tên -->.
// Nguồn: backlog/scored-backlog.json, backlog/sprint-1-burndown.json, backlog/github-state.json.
// Chạy từ gốc repo: node backlog/scripts/render-markdown-tables.mjs
import fs from "node:fs";

const scored = JSON.parse(fs.readFileSync("backlog/scored-backlog.json", "utf8"));
const burn = JSON.parse(fs.readFileSync("backlog/sprint-1-burndown.json", "utf8"));
const gstate = fs.existsSync("backlog/github-state.json") ? JSON.parse(fs.readFileSync("backlog/github-state.json", "utf8")) : { issues: {} };
const { rows, epicTotals, sample, totals } = scored;
const num = (k) => (gstate.issues[k] ? `#${gstate.issues[k].number}` : `(${k})`);
const fmt = (n) => Number(n).toLocaleString("en-US", { maximumFractionDigits: 1 });
const table = (head, body) => [`| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`, ...body.map((r) => `| ${r.join(" | ")} |`)].join("\n");
const issueRef = (r) => `${num(r.key)} ${r.key}`;

// LAB-1: MD chế tạo theo function (generator LAB-1) ↔ epic LAB-5
const LAB1 = [
  ["FN01 Xác thực & phân quyền (gồm 2 cấp tư cách)", 34, ["E02", "E03"], "Tư cách tách bảng riêng + 10 transition (ADR-0004, PREMISE LAB-4 §4)"],
  ["FN02 Master & 業務規程", 42, ["E04"], "Import Excel master (FT10) bỏ; thêm maker-checker, rollback, giới hạn 4 lần/năm"],
  ["FN03 Nhập hàng & niêm yết", 18, ["E05"], "Thêm 5 trạng thái lô, 繰越; màn tablet đã có ở prototype LAB-2"],
  ["FN04 相対取引 (gồm sửa / hủy)", 36, ["E06", "E08"], "Sửa tại chỗ → đơn sửa có duyệt + bản đảo / thay thế + khóa ngày (ADR-0003)"],
  ["FN05 せり (gồm offline)", 28, ["E07", "E14"], "Bỏ lịch phiên + bảng tiến độ (せり 10%); offline mở rộng sang nhận lô, giao hàng"],
  ["FN06 仲卸 – 買出人", 18, [], "Chuyển Option OPT-01 (SCOPE-OUT-04) — PREMISE LAB-4 §3"],
  ["FN07 Thanh toán, hóa đơn, công nợ", 36, ["E10"], "Bỏ hóa đơn / PDF (BE04 12 MD); thêm đối chiếu ngày, khóa ngày, tranh chấp"],
  ["FN08 完納奨励金", 29, ["E11"], "Tách 11 issue; thêm giao dịch logic, chênh lệch kỳ sau, test vector — RFP chi tiết hơn tóm tắt"],
  ["FN09 Công bố & báo cáo", 18, ["E12"], "Bỏ trang công bố (OPT-03); thêm 12 báo cáo cố định + file kế toán"],
  ["FN10 Quản trị, thông báo, NFR, hạ tầng", 28, ["E01", "E13", "E16"], "Thêm MFA, audit tìm kiếm, diễn tập khôi phục, load test, quality gate"],
  ["(mới) Giao hàng", 0, ["E09"], "RFP FR-DEL-01..05; LAB-1 không có"],
  ["(mới) Di chuyển dữ liệu", 0, ["E15"], "LAB-1 tính trong 移行 ngoài chế tạo; LAB-5 đưa vào backlog"],
];

// Phần spec LAB-4 của từng epic chưa thành issue, kèm lý do
const NOT_ISSUE = {
  E01: "Router 4G dự phòng (kiến nghị ở ADR-0006) — hạ tầng phía khách, không phải phần mềm",
  E02: "Tự đặt lại mật khẩu qua email — LAB-4 SCR001 đã chốt không có trong baseline (SYS_ADMIN cấp lại)",
  E03: "Điều kiện 解除 có cấu trúc (hạn mức tạm thời) — FLOW001 để mặc định là text; chưa cần",
  E06: "予約相対 (OPT-02) — ngoài baseline, RFP không yêu cầu",
  E07: "Lịch phiên せり, bảng tiến độ — LAB-4 đã bỏ (せり 10%)",
  E11: "PDF 計算書 / 返還インボイス (OPT-04) — không có trong 12 báo cáo bắt buộc",
  E12: "Trang công bố kết quả (OPT-03, chờ Q-07); gửi file kế toán tự động (SFTP/API) — chờ buổi họp giao diện",
  E13: "仲卸商品掲載・買出人注文 (OPT-01) — SCOPE-OUT-04",
  E15: "Số hóa sổ giấy cũ — RFP 10-01 không yêu cầu; chỉ migrate dữ liệu điện tử",
  E16: "UAT 6 tuần, đào tạo, hypercare 30 ngày — ngoài chế tạo (PREMISE L5-A6)",
};

const tables = {
  "epic-map": table(["Spec LAB-4", "Epic trên Project", "Ghi chú"], epicTotals.map((e) =>
    [e.spec, `${num(e.key)} — ${e.key} ${e.name}`, e.constraint ? `**Ràng buộc đặc thù:** ${e.constraint}` : ""])),

  "spec-issue": table(["Spec", "Epic", "Issue / sub-issue", "Phần spec chưa thành issue và vì sao"], epicTotals.map((e) => [e.spec, `${num(e.key)} ${e.key}`,
    rows.filter((r) => r.epic === e.key).map((r) => (r.parent ? "↳ " : "") + issueRef(r)).join(", "), NOT_ISSUE[e.key] || "Không có — toàn bộ spec đã thành issue"])),

  "domain": table(["Ràng buộc", "Issue", "Vì sao tách riêng"], rows.filter((r) => r.domain).map((r) =>
    [epicTotals.find((e) => e.key === r.epic).constraint, `${issueRef(r)} ${r.title.replace(/^\[奨励金\] /, "")}`, r.why])),

  "sample": table(["Issue", "Vì sao skill chọn", "Skill chấm (S × C → SWP)", "Bạn chốt", "Lý do"], sample.map(({ key, reasons }) => {
    const r = rows.find((x) => x.key === key);
    return [`${issueRef(r)} ${r.title}`, reasons.join("; "), `S${r.skill.s} × C${r.skill.c} → ${r.skill.swp}`,
      r.override ? `**S${r.final.s} × C${r.final.c} → ${r.final.swp}**` : `giữ ${r.final.swp}`, r.override || `Giữ: ${r.why}`];
  })),

  "epic-totals": table(["Epic", "Số issue", "Tổng SWP", "Tổng giờ", "Ghi chú"], [
    ...epicTotals.map((e) => [`${num(e.key)} ${e.key} ${e.name}`, e.issueCount, e.swp, fmt(e.hours), e.constraint ? `Đặc thù: ${e.constraint}` : ""]),
    ["**Tổng**", rows.length, `**${totals.swp}**`, `**${fmt(totals.hours)}**`, `≈ ${fmt(totals.hours / 8)} MD`]]),

  "lab1-compare": (() => {
    let t1 = 0, t5 = 0;
    const body = LAB1.map(([part, md, eks, why]) => {
      const h = epicTotals.filter((e) => eks.includes(e.key)).reduce((a, e) => a + e.hours, 0);
      const md5 = h / 8; t1 += md; t5 += md5;
      return [part, md ? `${md} MD` : "—", eks.length ? `${fmt(md5)} MD (${eks.join(", ")})` : "—", `${md5 - md >= 0 ? "+" : ""}${fmt(md5 - md)} MD`, why];
    });
    body.push(["**Tổng chế tạo**", `**${t1} MD**`, `**${fmt(t5)} MD**`, `**${fmt(t5 - t1)} MD**`, "Xem giải thích bên dưới bảng"]);
    return table(["Phần", "LAB-1", "LAB-5", "Chênh", "Vì sao"], body);
  })(),

  "sprint-status": (() => {
    const order = ["Done", "In Review", "In Progress", "Blocked"];
    const body = order.filter((s) => burn.byStatus[s]).map((s) => {
      const st = burn.byStatus[s];
      const notes = burn.issues.filter((i) => i.status === s && i.note).map((i) => `${num(i.key)}: ${i.note}`).join("; ");
      return [s, st.count, st.swp, `${st.keys.map((k) => num(k)).join(", ")}${notes ? " — " + notes : ""}`];
    });
    body.push(["**Tổng Sprint 1**", burn.issues.length, `**${burn.planned}**`, `Hoàn thành ${burn.byStatus.Done.swp}/${burn.planned} SWP (${Math.round((100 * burn.byStatus.Done.swp) / burn.planned)}%)`]);
    return table(["Trạng thái", "Số issue", "Tổng SWP", "Ghi chú"], body);
  })(),

  "burndown": table(["Ngày", "Lý tưởng (SWP còn)", "Thực tế (SWP còn)", "Lệch"], burn.points.map((p) =>
    [p.day === 0 ? "D0" : `D${p.day} (${p.label})`, fmt(p.ideal), p.actual, `${p.actual - p.ideal > 0 ? "+" : ""}${fmt(p.actual - p.ideal)}`])),
};

for (const file of ["README.md", "task-breakdown.md", "estimate.md", "progress-report.md"]) {
  if (!fs.existsSync(file)) continue;
  let text = fs.readFileSync(file, "utf8");
  for (const [name, md] of Object.entries(tables)) {
    const re = new RegExp(`(<!-- TABLE:${name} -->)[\\s\\S]*?(<!-- /TABLE:${name} -->)`, "g");
    text = text.replace(re, `$1\n${md}\n$2`);
  }
  fs.writeFileSync(file, text);
  console.log("rendered", file);
}
