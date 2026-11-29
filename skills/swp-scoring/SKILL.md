---
name: swp-scoring
description: Chấm SWP (Scope × Complexity → điểm) cho backlog đã break, quy ra giờ theo một quy tắc cố định, kiểm độ hạt (issue quá to phải tách), chọn issue mẫu để người review chốt, và xuất báo cáo HTML. Dùng khi break task từ detail design hoặc khi cần review lại ước lượng.
---

# swp-scoring — chấm SWP cho backlog

Skill tự viết cho LAB-5 (lớp không phát skill chấm SWP). Mục tiêu: **AI chấm nhanh và đều tay, người review chỉ đọc mẫu có rủi ro cao** thay vì đọc toàn bộ.

## 1. Thang chấm

**Scope (S)** — khối lượng thứ phải làm:

| S | Nghĩa |
|---|---|
| 1 | Một chỗ nhỏ: một hàm, một job, một quy tắc, một tài liệu ngắn |
| 2 | Một đơn vị hoàn chỉnh: một RPC kèm test, hoặc một màn đơn giản |
| 3 | Một màn hình nghiệp vụ đầy đủ, hoặc RPC + nhiều bảng + test |
| 4 | Xuyên nhiều thành phần (UI + API + DB + job) — gần như chắc chắn phải tách |

**Complexity (C)** — độ khó / rủi ro sai:

| C | Nghĩa |
|---|---|
| 1 | Làm thẳng, không nhánh nghiệp vụ |
| 2 | Có kiểm tra đầu vào, vài nhánh, phân quyền chuẩn |
| 3 | Quy tắc nghiệp vụ nhiều điều kiện, tách quyền (SOD), phụ thuộc trạng thái |
| 4 | Tiền / số lượng phải đúng tuyệt đối, đồng thời, đồng bộ offline, thuật toán nhiều biến |

**Ma trận SWP**:

| | C1 | C2 | C3 | C4 |
|---|---|---|---|---|
| **S1** | 1 | 2 | 3 | 5 |
| **S2** | 2 | 3 | 5 | 8 |
| **S3** | 3 | 5 | 8 | 13 |
| **S4** | 5 | 8 | 13 | 13 |

## 2. Quy tắc độ hạt
- Issue lá (được làm trực tiếp) tối đa **8 SWP**. **13 = phải tách** thành sub-issue; issue cha giữ S/C gốc để thấy vì sao tách, và SWP của cha = tổng SWP các sub-issue (không cộng hai lần vào tổng epic).
- Issue thiếu spec căn cứ hoặc thiếu lý do chấm → báo lỗi, không cho qua.

## 3. Quy ra giờ (một quy tắc, áp cho mọi issue)
`giờ = SWP × 4h × hệ số`, làm tròn lên 0,5h.
- 4h/SWP = giờ của 1 dev có AI hỗ trợ, gồm code + unit test + tự review + sửa sau review.
- Hệ số **1,25** cho issue gắn cờ ràng buộc đặc thù (完納奨励金, 許可/承認, 業務規程): cộng giờ đối chiếu nghiệp vụ và test biên. Còn lại hệ số 1,0.

## 4. Chọn issue mẫu cho người review
Script tự chọn, mỗi issue ghi lý do được chọn:
1. Mọi issue lá **8 SWP** (sát ngưỡng phải tách).
2. Mọi issue có cờ đặc thù **và** C = 4.
3. Issue có tín hiệu lệch: S ≥ 3 nhưng C = 1, hoặc S = 1 nhưng C = 4.
4. Issue cha đã bị tách (kiểm tra tách đúng chỗ).
5. Mỗi epic chưa có mẫu nào → lấy issue SWP cao nhất của epic đó.

## 5. Quy trình
1. AI soạn S, C, lý do, spec căn cứ cho từng issue trong `backlog/backlog-data.mjs`.
2. Chạy `node skills/swp-scoring/scripts/score-backlog.mjs` → `backlog/scored-backlog.json` + `reports/swp-report.html`.
3. Người review mở HTML, đọc phần "Issue mẫu", đối chiếu với spec LAB-4. Đồng ý thì giữ; không đồng ý thì ghi vào `reviewOverrides` (S mới, C mới, lý do) rồi chạy lại. Báo cáo hiện cột "Skill chấm" và "Người chốt" cạnh nhau.
4. Chỉ sau bước 3 mới ghi SWP lên GitHub Project (`backlog/scripts/push-backlog-to-github.mjs`, field "SWP (đã review)").
