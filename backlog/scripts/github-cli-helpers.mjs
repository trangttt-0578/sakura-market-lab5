// Gọi gh CLI + lưu trạng thái để chạy lại không tạo trùng (resume-safe).
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

export const STATE_FILE = "backlog/github-state.json";

export function loadState() {
  return fs.existsSync(STATE_FILE)
    ? JSON.parse(fs.readFileSync(STATE_FILE, "utf8"))
    : { issues: {}, subLinks: {}, items: {}, fieldsDone: {}, closed: {}, project: null, fields: null };
}
export const saveState = (s) => fs.writeFileSync(STATE_FILE, JSON.stringify(s, null, 1));

export function gh(args, { json = false, retries = 3 } = {}) {
  for (let i = 1; ; i++) {
    try {
      const out = execFileSync("gh", args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 32 * 1024 * 1024 });
      return json ? JSON.parse(out) : out.trim();
    } catch (e) {
      const msg = (e.stderr || e.message || "").toString();
      if (i >= retries || !/rate limit|timeout|502|503|ECONNRESET|secondary|error connecting|connection|EOF|TLS/i.test(msg)) {
        throw new Error(`gh ${args.slice(0, 3).join(" ")} … failed: ${msg.slice(0, 400)}`);
      }
      execFileSync(process.platform === "win32" ? "powershell" : "sleep", process.platform === "win32" ? ["-c", `Start-Sleep ${5 * i}`] : [String(5 * i)]);
    }
  }
}

export function graphql(query, variables = {}) {
  const args = ["api", "graphql", "-f", `query=${query}`];
  for (const [k, v] of Object.entries(variables)) args.push(typeof v === "number" ? "-F" : "-f", `${k}=${v}`);
  const res = gh(args, { json: true });
  if (res.errors) throw new Error(JSON.stringify(res.errors).slice(0, 400));
  return res.data;
}

export function withBodyFile(body, fn) {
  const file = path.join(os.tmpdir(), `lab5-body-${process.pid}-${Date.now()}.md`);
  fs.writeFileSync(file, body);
  try { return fn(file); } finally { fs.rmSync(file, { force: true }); }
}
