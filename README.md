# Sakura Market — LAB-5 backlog

**Dự án:** 桜水産市場 運営支援システム (chợ thủy sản hư cấu) · **Mã học viên:** trangttt-0578 · **Đề:** Product A (sàn đấu giá thủy sản)

## Tổng quan
- Backlog break từ **bộ spec LAB-4 hoàn tất ngày 2026-11-28** (wireframe, architecture, 10 ADR, 10 screen spec, 6 flow, gap list G-01…G-20).
- **PREMISE.md có thay đổi** so với LAB-4: sửa / thêm 4 điểm spec (P-01…P-04), 6 giả định mới (L5-A1…A6), 4 hướng đã chốt.
- **16 epic · 94 issue (gồm 7 sub-issue) · 441 SWP · 1.866 giờ**. Hạng mục 完納奨励金 tách riêng thành 11 issue.
- Sprint giả lập đã chạy: **Sprint 1** (2026-12-07 → 2026-12-18) — xong 50 / 65 SWP.

## Link
| | |
|---|---|
| Repo | https://github.com/trangttt-0578/sakura-market-lab5 |
| GitHub Project | https://github.com/users/trangttt-0578/projects/1 |
| Báo cáo HTML chấm SWP (trong repo) | [`reports/swp-report.html`](reports/swp-report.html) · xem trực tiếp: https://trangttt-0578.github.io/sakura-market-lab5/reports/swp-report.html |
| Burndown Sprint 1 | [`reports/sprint-1-burndown.svg`](reports/sprint-1-burndown.svg) |

Kiểm tra truy cập không đăng nhập (2026-11-29, gọi không kèm token): repo, Project (public) và 2 trang trên GitHub Pages đều trả về 200. Học viên đã mở thử repo, Project và trang HTML bằng cửa sổ ẩn danh (2026-11-29): xem được, không cần đăng nhập. Project có 2 view: bảng (View 1) và Board theo Status (View 2).

## Cấu trúc repo
| File / thư mục | Nội dung |
|---|---|
| `README.md` | File này |
| `PREMISE.md` | Backlog khác spec LAB-4 ở đâu: spec thêm / bỏ / sửa, giả định bổ sung, hướng đã chốt |
| `task-breakdown.md` | Nguyên tắc chia task, spec → issue, hạng mục ràng buộc đặc thù, chỗ hở của spec LAB-4 |
| `estimate.md` | Issue mẫu skill chọn + PL chốt, cách quy ra giờ, tổng theo epic, so với LAB-1 |
| `progress-report.md` | Sprint 1: trạng thái, burndown, rủi ro trễ |
| `AI-report.md` | Skill / prompt đã dùng, cách review output AI, điểm hiệu quả và chưa tốt |
| `reports/` | Báo cáo HTML của skill chấm SWP (`swp-report.html`) + burndown SVG |
| `skills/swp-scoring/` | Skill chấm SWP tự viết: `SKILL.md` (thang chấm, quy trình) + script chấm và dựng HTML |
| `backlog/backlog-data.mjs` | Nguồn dữ liệu duy nhất của backlog (epic, issue, S/C, spec căn cứ, phụ trách giả định, sprint, kết quả review, mô phỏng Sprint 1) |
| `backlog/scored-backlog.json`, `backlog/sprint-1-burndown.json` | Kết quả chấm điểm và burndown do script sinh |
| `backlog/github-state.json` | Ánh xạ mã issue ↔ số issue / item trên GitHub (để chạy lại không trùng) |
| `backlog/scripts/` | Script đẩy backlog lên GitHub (issue, sub-issue, Project, field), đối chiếu Project với dữ liệu, mô phỏng burndown, sinh bảng Markdown |
| `.gitignore` | — |

Chạy lại toàn bộ: `node skills/swp-scoring/scripts/score-backlog.mjs` → `node backlog/scripts/simulate-sprint-1-burndown.mjs` → `node backlog/scripts/push-backlog-to-github.mjs` → `node backlog/scripts/render-markdown-tables.mjs`.

## Spec → epic

<!-- TABLE:epic-map -->
| Spec LAB-4 | Epic trên Project | Ghi chú |
|---|---|---|
| ADR-0001, ADR-0002, ADR-0010, architecture.md | #1 — E01 Nền tảng & môi trường |  |
| F001, SCR001, SCR005, permissions-matrix.md | #2 — E02 Xác thực · tài khoản · role |  |
| F002, SCR003, SCR004, FLOW001, ADR-0004 | #3 — E03 Tư cách tham gia 許可 / 承認 | **Ràng buộc đặc thù:** 許可 ≠ 承認 (2 cấp pháp lý) |
| F003, F004, SCR006–008, FLOW006, ADR-0005 | #4 — E04 Master · lịch chợ · 業務規程 có phiên bản | **Ràng buộc đặc thù:** 業務規程 riêng của chợ |
| F005, SCR009, SCR010, FLOW002 | #5 — E05 Lô hàng & 目利き | **Ràng buộc đặc thù:** Giữ người ở 目利き |
| F006, SCR011, SCR013, FLOW003 | #6 — E06 相対取引 (luồng chính) | **Ràng buộc đặc thù:** 相対 90% giá trị |
| F007, SCR012, ADR-0009 | #7 — E07 せり — ghi kết quả | **Ràng buộc đặc thù:** Chỉ ghi kết quả, không OCR |
| F008, SCR014, SCR015, MOD001, FLOW003b, ADR-0003 | #8 — E08 Đơn sửa sau xác nhận & khóa 業務日 |  |
| F009, SCR016, FLOW004 | #9 — E09 Giao hàng (引渡し) |  |
| F010, F011, SCR017–019, FLOW005 | #10 — E10 Đối chiếu ngày · thanh toán · tranh chấp |  |
| F012, SCR020, FLOW005 ALG-INC-01 | #11 — E11 完納奨励金 | **Ràng buộc đặc thù:** 完納奨励金 (logic nhiều biến) |
| F013, SCR021, rfp-compliance-matrix §3, ADR-0008 | #12 — E12 Báo cáo · CSV · liên kết kế toán |  |
| F014–F017, SCR002, SCR022–024, ADR-0007 | #13 — E13 Thông báo · audit · trang chủ · xem từ bên ngoài |  |
| F018, ADR-0006 | #14 — E14 Làm tiếp khi mất mạng (offline) |  |
| F019 | #15 — E15 Di chuyển dữ liệu |  |
| architecture.md § NFR, compliance §4 | #16 — E16 Chất lượng · NFR · sẵn sàng release |  |
<!-- /TABLE:epic-map -->

_Nội dung trong repo là tự viết, dữ liệu hư cấu; không chép RFP, không có dữ liệu thật hay khóa bí mật. Người phụ trách trên Project là vai trò giả định._
