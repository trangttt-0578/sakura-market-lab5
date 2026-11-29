// Đẩy backlog đã chấm lên GitHub: nhãn → epic/issue → sub-issue → Project (field, iteration) → giá trị field → đóng issue Done.
// Mọi bước ghi vào backlog/github-state.json nên chạy lại được an toàn sau khi bị ngắt.
// Chạy từ gốc repo: node backlog/scripts/push-backlog-to-github.mjs
import fs from "node:fs";
import { gh, graphql, loadState, saveState, withBodyFile } from "./github-cli-helpers.mjs";
import { LABELS, issueLabels, issueTitle, epicTitle, issueBody, epicBody } from "./build-issue-bodies.mjs";
import { team, sprint1Simulation } from "../backlog-data.mjs";

const OWNER = "trangttt-0578", REPO = `${OWNER}/sakura-market-lab5`;
const PROJECT_TITLE = "Sakura Market LAB-5 — Product A backlog";
const SPRINTS = 7, SPRINT_START = "2026-12-07";
const scored = JSON.parse(fs.readFileSync("backlog/scored-backlog.json", "utf8"));
const rows = scored.rows, epics = scored.epicTotals;
const sim = new Map(sprint1Simulation.map(([k, status]) => [k, status]));
const state = loadState();
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);

// 1. Nhãn
for (const [name, color, desc] of LABELS) gh(["label", "create", name, "--repo", REPO, "--color", color, "--description", desc, "--force"]);

// 2a. Đối chiếu: issue đã tạo trên GitHub nhưng chưa kịp ghi state (mạng ngắt giữa chừng) → nhận lại, không tạo trùng
for (const it of gh(["issue", "list", "--repo", REPO, "--state", "all", "--limit", "300", "--json", "number,title,url"], { json: true })) {
  const key = (it.title.match(/^\[([^\]]+)\]/) || [])[1];
  if (!key || state.issues[key]) continue;
  const meta = gh(["api", `repos/${REPO}/issues/${it.number}`], { json: true });
  state.issues[key] = { number: it.number, id: meta.id, nodeId: meta.node_id, url: it.url };
  saveState(state); log("reconciled", key, "#" + it.number);
}

// 2. Epic + issue
function createIssue(key, title, body, labels) {
  if (state.issues[key]) return;
  const url = withBodyFile(body, (f) => gh(["issue", "create", "--repo", REPO, "--title", title, "--body-file", f, ...labels.flatMap((l) => ["--label", l])]));
  const number = Number(url.split("/").pop());
  const meta = gh(["api", `repos/${REPO}/issues/${number}`], { json: true });
  state.issues[key] = { number, id: meta.id, nodeId: meta.node_id, url };
  saveState(state); log("issue", key, "#" + number);
}
for (const e of epics) createIssue(e.key, epicTitle(e), epicBody(e, rows), ["epic"]);
for (const r of rows) {
  const epic = epics.find((e) => e.key === r.epic);
  createIssue(r.key, issueTitle(r), issueBody(r, epic, rows.filter((c) => c.parent === r.key)), issueLabels(r));
}

// 3. Sub-issue: issue → epic, sub-issue → issue cha
for (const r of rows) {
  const parentKey = r.parent || r.epic;
  if (state.subLinks[r.key]) continue;
  gh(["api", "-X", "POST", `repos/${REPO}/issues/${state.issues[parentKey].number}/sub_issues`, "-F", `sub_issue_id=${state.issues[r.key].id}`]);
  state.subLinks[r.key] = parentKey; saveState(state); log("sub-issue", r.key, "→", parentKey);
}

if (process.argv.includes("--issues-only")) { log("Dừng sau bước sub-issue (--issues-only)"); process.exit(0); }

// 4. Project
if (!state.project) {
  const p = gh(["project", "create", "--owner", OWNER, "--title", PROJECT_TITLE, "--format", "json"], { json: true });
  state.project = { number: p.number, id: p.id, url: p.url }; saveState(state);
  gh(["project", "link", String(p.number), "--owner", OWNER, "--repo", REPO]);
  gh(["project", "edit", String(p.number), "--owner", OWNER, "--visibility", "PUBLIC"]);
  log("project", p.url);
}
const PN = String(state.project.number), PID = state.project.id;

// 5. Field
if (!state.fields) {
  const add = (name, type, opts) => gh(["project", "field-create", PN, "--owner", OWNER, "--name", name, "--data-type", type,
    ...(opts ? ["--single-select-options", opts.join(",")] : []), "--format", "json"], { json: true });
  add("SWP (đã review)", "NUMBER"); add("Giờ ước lượng", "NUMBER");
  add("Phụ trách (giả định)", "SINGLE_SELECT", Object.keys(team)); add("Loại", "SINGLE_SELECT", ["Epic", "Issue", "Sub-issue"]);
  const list = gh(["project", "field-list", PN, "--owner", OWNER, "--format", "json"], { json: true }).fields;
  const status = list.find((f) => f.name === "Status");
  graphql(`mutation($f:ID!){updateProjectV2Field(input:{fieldId:$f,singleSelectOptions:[
    {name:"Todo",color:GRAY,description:""},{name:"In Progress",color:YELLOW,description:""},{name:"In Review",color:BLUE,description:""},
    {name:"Blocked",color:RED,description:"Chờ phụ thuộc / khách"},{name:"Done",color:GREEN,description:""}]}){projectV2Field{... on ProjectV2SingleSelectField{id}}}}`, { f: status.id });
  const iters = Array.from({ length: SPRINTS }, (_, i) => {
    const d = new Date(SPRINT_START); d.setDate(d.getDate() + 14 * i);
    return `{title:"Sprint ${i + 1}",startDate:"${d.toISOString().slice(0, 10)}",duration:14}`;
  }).join(",");
  graphql(`mutation($p:ID!){createProjectV2Field(input:{projectId:$p,dataType:ITERATION,name:"Iteration",
    iterationConfiguration:{startDate:"${SPRINT_START}",duration:14,iterations:[${iters}]}}){projectV2Field{... on ProjectV2IterationField{id}}}}`, { p: PID });
  const fields = graphql(`query($p:ID!){node(id:$p){... on ProjectV2{fields(first:50){nodes{
    ... on ProjectV2Field{id name} ... on ProjectV2SingleSelectField{id name options{id name}}
    ... on ProjectV2IterationField{id name configuration{iterations{id title}}}}}}}}`, { p: PID }).node.fields.nodes;
  const by = (n) => fields.find((f) => f.name === n);
  const opt = (f) => Object.fromEntries(f.options.map((o) => [o.name, o.id]));
  state.fields = {
    swp: by("SWP (đã review)").id, hours: by("Giờ ước lượng").id,
    owner: { id: by("Phụ trách (giả định)").id, opts: opt(by("Phụ trách (giả định)")) },
    type: { id: by("Loại").id, opts: opt(by("Loại")) },
    status: { id: by("Status").id, opts: opt(by("Status")) },
    iteration: { id: by("Iteration").id, opts: Object.fromEntries(by("Iteration").configuration.iterations.map((i) => [i.title, i.id])) },
  };
  saveState(state); log("fields ok");
}
const F = state.fields;

// 6. Thêm item + đặt giá trị field
const edit = (item, field, kind, value) => gh(["project", "item-edit", "--id", item, "--project-id", PID, "--field-id", field, `--${kind}`, String(value)]);
const keys = [...epics.map((e) => e.key), ...rows.map((r) => r.key)];
for (const key of keys) {
  if (!state.items[key]) {
    state.items[key] = gh(["project", "item-add", PN, "--owner", OWNER, "--url", state.issues[key].url, "--format", "json"], { json: true }).id;
    saveState(state);
  }
  if (state.fieldsDone[key]) continue;
  const item = state.items[key], r = rows.find((x) => x.key === key);
  if (!r) {
    edit(item, F.type.id, "single-select-option-id", F.type.opts.Epic);
    edit(item, F.status.id, "single-select-option-id", F.status.opts[["E01", "E02", "E03"].includes(key) ? "In Progress" : "Todo"]);
  } else {
    edit(item, F.type.id, "single-select-option-id", F.type.opts[r.parent ? "Sub-issue" : "Issue"]);
    edit(item, F.swp, "number", r.boardSwp);
    edit(item, F.hours, "number", r.hours);
    edit(item, F.owner.id, "single-select-option-id", F.owner.opts[r.owner]);
    edit(item, F.iteration.id, "iteration-id", F.iteration.opts[`Sprint ${r.sprint}`]);
    edit(item, F.status.id, "single-select-option-id", F.status.opts[sim.get(key) || "Todo"]);
  }
  state.fieldsDone[key] = true; saveState(state); log("fields", key);
}

// 7. Đóng issue Done (giả lập Sprint 1)
for (const [key, status] of sim) {
  if (status !== "Done" || state.closed[key]) continue;
  gh(["issue", "close", String(state.issues[key].number), "--repo", REPO, "--reason", "completed"]);
  state.closed[key] = true; saveState(state);
}
log("DONE", state.project.url);
