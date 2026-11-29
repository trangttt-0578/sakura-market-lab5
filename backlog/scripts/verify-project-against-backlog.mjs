// Đối chiếu GitHub Project với backlog đã chấm: mỗi item có đủ field và giá trị khớp dữ liệu.
// Chạy từ gốc repo: node backlog/scripts/verify-project-against-backlog.mjs
import fs from "node:fs";
import { gh } from "./github-cli-helpers.mjs";
import { sprint1Simulation } from "../backlog-data.mjs";

const OWNER = "trangttt-0578";
const state = JSON.parse(fs.readFileSync("backlog/github-state.json", "utf8"));
const scored = JSON.parse(fs.readFileSync("backlog/scored-backlog.json", "utf8"));
const sim = new Map(sprint1Simulation.map(([k, s]) => [k, s]));
const items = gh(["project", "item-list", String(state.project.number), "--owner", OWNER, "--limit", "300", "--format", "json"], { json: true }).items;
const byNumber = new Map(items.map((it) => [it.content?.number, it]));

const problems = [];
let swpSum = 0, hourSum = 0;
const check = (key, cond, msg) => { if (!cond) problems.push(`${key}: ${msg}`); };
for (const e of scored.epicTotals) {
  const it = byNumber.get(state.issues[e.key].number);
  check(e.key, it, "không có trên Project");
  if (it) check(e.key, it["loại"] === "Epic", `Loại ${it["loại"]} ≠ Epic`);
}
for (const r of scored.rows) {
  const it = byNumber.get(state.issues[r.key].number);
  if (!it) { problems.push(`${r.key}: không có trên Project`); continue; }
  const swp = it["sWP (đã review)"];
  const hours = it["giờ ước lượng"];
  check(r.key, it["loại"] === (r.parent ? "Sub-issue" : "Issue"), `Loại ${it["loại"]}`);
  check(r.key, it["phụ trách (giả định)"] === r.owner, `Phụ trách ${it["phụ trách (giả định)"]} ≠ ${r.owner}`);
  const status = it.status;
  const iter = it.iteration?.title;
  check(r.key, Number(swp) === r.boardSwp, `SWP ${swp} ≠ ${r.boardSwp}`);
  check(r.key, Number(hours) === r.hours, `giờ ${hours} ≠ ${r.hours}`);
  check(r.key, status === (sim.get(r.key) || "Todo"), `Status ${status} ≠ ${sim.get(r.key) || "Todo"}`);
  check(r.key, iter === `Sprint ${r.sprint}`, `Iteration ${iter} ≠ Sprint ${r.sprint}`);
  if (r.countsInTotal) { swpSum += Number(swp) || 0; hourSum += Number(hours) || 0; }
}
console.log(`items trên Project: ${items.length} (kỳ vọng ${scored.epicTotals.length + scored.rows.length})`);
console.log(`tổng SWP issue lá trên Project: ${swpSum} (kỳ vọng ${scored.totals.swp}) · giờ: ${hourSum} (kỳ vọng ${scored.totals.hours})`);
console.log(problems.length ? `LỆCH ${problems.length}:\n  ` + problems.slice(0, 40).join("\n  ") : "KHỚP: mọi item có đủ SWP, giờ, Status, Iteration đúng dữ liệu");
if (items[0]) console.log("ví dụ khóa field:", Object.keys(items[0]).join(", "));
