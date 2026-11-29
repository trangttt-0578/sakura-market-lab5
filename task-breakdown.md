# Task breakdown — từ spec LAB-4 tới backlog trên GitHub Project

Nguồn dữ liệu duy nhất: [`backlog/backlog-data.mjs`](backlog/backlog-data.mjs). Các bảng dưới đây sinh tự động từ dữ liệu này và số issue thật trên GitHub (`backlog/scripts/render-markdown-tables.mjs`).

## 1. Nguyên tắc chia task

### Độ hạt — chia tới đâu thì dừng
- **Epic** = một nhóm tính năng của LAB-4 (F001–F019 gom thành 16 epic) + một epic chất lượng / NFR. Epic không mang SWP riêng.
- **Issue** = một sản phẩm review và merge độc lập được: một RPC kèm test, một màn hình, một job, một tài liệu làm rõ. Dừng chia khi issue **≤ 8 SWP** (≈ ≤ 4 ngày của một người) **và** có spec căn cứ để viết Định nghĩa xong.
- **Sub-issue** = chỉ tách khi issue chấm **13 SWP** (quy tắc của skill SWP). Có 2 issue phải tách: 08-3 (áp đơn sửa) → 4 sub-issue theo loại đối tượng; 14-1 (hàng đợi offline) → 3 sub-issue theo quy ước của ADR-0006.
- Tách theo **ranh giới dữ liệu / quy tắc**, không theo tầng kỹ thuật, trừ khi UI và RPC do 2 người khác nhau làm song song (ví dụ 06-2 RPC xác nhận 相対 ↔ 06-4 màn SCR011).
- **Issue làm rõ** (nhãn `làm rõ`) và **issue sửa spec** (nhãn `sửa spec`) là issue thật, có SWP, có người phụ trách (PL), vì chúng chặn issue khác.

### Định nghĩa xong (áp cho mọi issue, in sẵn trong nội dung issue)
1. Đúng spec căn cứ; chỗ nào lệch thì cập nhật spec / PREMISE.md.
2. Code + unit test; với RPC: mỗi nhánh quy tắc có ca test trong `verify:db` (PGlite) — PREMISE P-04.
3. Lint / typecheck / build xanh trên CI.
4. Qua quality gate: **AI review đạt và người review đạt** (checklist của issue 16-5).
5. Có audit log cho thao tác ghi.

### Cách dùng epic → issue → sub-issue trên Project
- Epic là issue có nhãn `epic`; mỗi issue là **sub-issue của epic** (tính năng sub-issue của GitHub), sub-issue thật (08-3a…, 14-1a…) là sub-issue của issue cha → cây 3 cấp hiện trong tab "Sub-issues" của từng issue.
- Field của Project: **Status** (Todo / In Progress / In Review / Blocked / Done), **Iteration** (Sprint 1–7, 2 tuần), **SWP (đã review)**, **Giờ ước lượng**, **Phụ trách (giả định)**, **Loại** (Epic / Issue / Sub-issue).
- Nhãn ràng buộc đặc thù: `đặc thù: 完納奨励金`, `đặc thù: 許可/承認`, `đặc thù: 業務規程` → lọc nhanh trên board.

## 2. Spec → issue

<!-- TABLE:spec-issue -->
| Spec | Epic | Issue / sub-issue | Phần spec chưa thành issue và vì sao |
|---|---|---|---|
| ADR-0001, ADR-0002, ADR-0010, architecture.md | #1 E01 | #17 01-1, #18 01-2, #19 01-3, #20 01-4, #21 01-5, #22 01-6 | Router 4G dự phòng (kiến nghị ở ADR-0006) — hạ tầng phía khách, không phải phần mềm |
| F001, SCR001, SCR005, permissions-matrix.md | #2 E02 | #23 02-1, #24 02-2, #25 02-3, #26 02-4 | Tự đặt lại mật khẩu qua email — LAB-4 SCR001 đã chốt không có trong baseline (SYS_ADMIN cấp lại) |
| F002, SCR003, SCR004, FLOW001, ADR-0004 | #3 E03 | #27 03-1, #28 03-2, #29 03-3, #30 03-4, #31 03-5, #32 03-6 | Điều kiện 解除 có cấu trúc (hạn mức tạm thời) — FLOW001 để mặc định là text; chưa cần |
| F003, F004, SCR006–008, FLOW006, ADR-0005 | #4 E04 | #33 04-1, #34 04-2, #35 04-3, #36 04-4, #37 04-5, #38 04-6 | Không có — toàn bộ spec đã thành issue |
| F005, SCR009, SCR010, FLOW002 | #5 E05 | #39 05-1, #40 05-2, #41 05-3, #42 05-4, #43 05-5 | Không có — toàn bộ spec đã thành issue |
| F006, SCR011, SCR013, FLOW003 | #6 E06 | #44 06-1, #45 06-2, #46 06-3, #47 06-4, #48 06-5, #49 06-6 | 予約相対 (OPT-02) — ngoài baseline, RFP không yêu cầu |
| F007, SCR012, ADR-0009 | #7 E07 | #50 07-1, #51 07-2 | Lịch phiên せり, bảng tiến độ — LAB-4 đã bỏ (せり 10%) |
| F008, SCR014, SCR015, MOD001, FLOW003b, ADR-0003 | #8 E08 | #52 08-1, #53 08-2, #54 08-3, ↳ #55 08-3a, ↳ #56 08-3b, ↳ #57 08-3c, ↳ #58 08-3d, #59 08-4, #60 08-5 | Không có — toàn bộ spec đã thành issue |
| F009, SCR016, FLOW004 | #9 E09 | #61 09-1, #62 09-2, #63 09-3, #64 09-4 | Không có — toàn bộ spec đã thành issue |
| F010, F011, SCR017–019, FLOW005 | #10 E10 | #65 10-1, #66 10-2, #67 10-3, #68 10-4, #69 10-5 | Không có — toàn bộ spec đã thành issue |
| F012, SCR020, FLOW005 ALG-INC-01 | #11 E11 | #70 11-1, #71 11-2, #72 11-3, #73 11-4, #74 11-5, #75 11-6, #76 11-7, #77 11-8, #78 11-9, #79 11-10, #80 11-11 | PDF 計算書 / 返還インボイス (OPT-04) — không có trong 12 báo cáo bắt buộc |
| F013, SCR021, rfp-compliance-matrix §3, ADR-0008 | #12 E12 | #81 12-1, #82 12-2, #83 12-3, #84 12-4, #85 12-5, #86 12-6, #87 12-7 | Trang công bố kết quả (OPT-03, chờ Q-07); gửi file kế toán tự động (SFTP/API) — chờ buổi họp giao diện |
| F014–F017, SCR002, SCR022–024, ADR-0007 | #13 E13 | #88 13-1, #89 13-2, #90 13-3, #91 13-4, #92 13-5 | 仲卸商品掲載・買出人注文 (OPT-01) — SCOPE-OUT-04 |
| F018, ADR-0006 | #14 E14 | #93 14-1, ↳ #94 14-1a, ↳ #95 14-1b, ↳ #96 14-1c, #97 14-2, #98 14-3, #99 14-4 | Không có — toàn bộ spec đã thành issue |
| F019 | #15 E15 | #100 15-1, #101 15-2, #102 15-3, #103 15-4 | Số hóa sổ giấy cũ — RFP 10-01 không yêu cầu; chỉ migrate dữ liệu điện tử |
| architecture.md § NFR, compliance §4 | #16 E16 | #104 16-1, #105 16-2, #106 16-3, #107 16-4, #108 16-5, #109 16-6, #110 16-7 | UAT 6 tuần, đào tạo, hypercare 30 ngày — ngoài chế tạo (PREMISE L5-A6) |
<!-- /TABLE:spec-issue -->

**Phần chưa thành issue không gắn với một epic cụ thể**

| Phần spec LAB-4 | Vì sao chưa thành issue |
|---|---|
| Option OPT-05 mua từ xa, OPT-06 AI gợi ý chất lượng, OPT-07 phân tích / dự báo | Ngoài baseline (RFP 04-05: Option báo giá riêng, không gộp vào công số baseline) |
| 要件定義, quản lý dự án | Không phải chế tạo; nằm ngoài backlog theo giả định L5-A6 |
| API contract chi tiết từng endpoint | Viết trong issue khi làm (giả định L5-A4), không tách issue riêng |
| Câu hỏi khách không chặn việc (Q-03, Q-04, Q-05, Q-07, Q-08, Q-09, Q-10, Q-12, Q-13, Q-14) | Thiết kế đã có phương án mặc định; chỉ tạo issue làm rõ cho câu hỏi chặn việc (Q-01/02/11 → #80, Q-06 → #87) |

## 3. Hạng mục chịu ràng buộc đặc thù của đề

**完納奨励金** được tách thành **11 issue** theo từng biến của công thức (ALG-INC-01) thay vì một issue "tính 奨励金", vì mỗi biến có quy tắc và ca biên riêng, sai một biến là sai tiền: hạn thanh toán theo 業務日, gom giao dịch logic, bậc tỷ lệ + hệ số 110/100 + làm tròn, trạng thái 保留, tính / chốt có tách quyền, chênh lệch kỳ sau, số phải trả không âm, bộ test vector, màn hình, và issue làm rõ công thức với khách. Hai ràng buộc đặc thù khác của Product A (許可 ≠ 承認; 業務規程 riêng của chợ) cũng được gắn nhãn riêng.

<!-- TABLE:domain -->
| Ràng buộc | Issue | Vì sao tách riêng |
|---|---|---|
| 許可 ≠ 承認 (2 cấp pháp lý) | #27 03-1 Bảng qualifications + qualification_events, ràng buộc basis ↔ org_type (G-01, G-02) | Ràng buộc pháp lý vào schema |
| 許可 ≠ 承認 (2 cấp pháp lý) | #28 03-2 RPC chuyển trạng thái tư cách FLOW001 T1–T10 (đường khôi phục 許可 ≠ 承認) | 10 transition, khác nhau theo căn cứ, có SOD |
| 許可 ≠ 承認 (2 cấp pháp lý) | #29 03-3 Hàm qualification_check() + thông điệp phân biệt 許可 / 承認 / 一時停止 / 再審査 | Dùng ở mọi RPC xác nhận |
| 許可 ≠ 承認 (2 cấp pháp lý) | #30 03-4 Batch 00:05 hết hạn tư cách + 06:00 danh sách sắp hết hạn | Job định kỳ đơn giản |
| 許可 ≠ 承認 (2 cấp pháp lý) | #32 03-6 SCR004 chi tiết tổ chức + lịch sử tư cách + hộp thoại chuyển trạng thái | Nhiều trạng thái hiển thị theo căn cứ và role |
| 業務規程 riêng của chợ | #34 04-2 RPC phiên bản quy tắc FLOW006 (soạn, gửi, duyệt, từ chối, hủy, rollback; RULE-SOD/4PY/TIER) | Nhiều trạng thái + giới hạn 4 lần/năm |
| 業務規程 riêng của chợ | #36 04-4 SCR007 màn phiên bản: form tham số, bảng bậc tỷ lệ, so sánh khác biệt | Form lớn, nhiều trạng thái |
| 完納奨励金 (logic nhiều biến) | #70 11-1 add_business_days + 支払期日 theo phiên bản ngày giao dịch gốc | Ranh giới 休市日 |
| 完納奨励金 (logic nhiều biến) | #71 11-2 Gom giao dịch logic (chuỗi origin) + 完納日 trên cả chuỗi | Chống tính hai lần |
| 完納奨励金 (logic nhiều biến) | #72 11-3 Bậc tỷ lệ (≥ ngưỡng) + hệ số 110/100 + làm tròn xuống một lần | Sai 1 yên là sai tiền |
| 完納奨励金 (logic nhiều biến) | #73 11-4 Trạng thái 保留 chặn chốt (INC-PENDING) | Phụ thuộc ngày hiện tại |
| 完納奨励金 (logic nhiều biến) | #74 11-5 rpc_calculate: lượt mới, superseded, lý do từng giao dịch | Ghi kết quả + lịch sử |
| 完納奨励金 (logic nhiều biến) | #75 11-6 rpc_approve: người tính ≠ người chốt, không tính lại, kiểm dữ liệu đổi | Sửa lỗi SOD của LAB-2 |
| 完納奨励金 (logic nhiều biến) | #76 11-7 incentive_adjustments: sinh từ đơn sửa khi kỳ gốc đã chốt, gán khi chốt kỳ sau | Xuyên module đơn sửa |
| 完納奨励金 (logic nhiều biến) | #77 11-8 Số phải trả không âm, phần âm chuyển kỳ sau | Một quy tắc nhưng ảnh hưởng tiền |
| 完納奨励金 (logic nhiều biến) | #78 11-9 Bộ test vector INC-EDGE-01..03 + ca đảo / thay thế / quá hạn (PGlite) | Test chấp nhận của khách |
| 完納奨励金 (logic nhiều biến) | #79 11-10 SCR020 màn tính / chốt | Bảng lớn + chi tiết giao dịch |
| 完納奨励金 (logic nhiều biến) | #80 11-11 Làm rõ công thức với khách (Q-01, Q-02, Q-11) | Chặn 11-3 |
|  | #101 15-2 Wave 1: tổ chức + tư cách (tách license cũ theo loại) | Ánh xạ 許可 / 承認 |
<!-- /TABLE:domain -->

## 4. Chỗ hở / mâu thuẫn của spec LAB-4 phát hiện khi break

| Spec | Chỗ hở / mâu thuẫn | Xử lý |
|---|---|---|
| SCR011 §3, SCR016 §3 | 2 phần tử có trên wireframe nhưng spec chưa gán mã (badge "NEW") | Đã sửa thiết kế — PREMISE **P-01** (bổ sung mã thực hiện ở #109) |
| SCR010, FLOW002 § 繰越 | Thao tác 繰越 không có spec UI | Đã sửa thiết kế — PREMISE **P-02** (chi tiết UI chốt ở #110) |
| MOD001 / SCR014 | Form đơn sửa dùng ở 5 màn nhưng spec nằm trong SCR014, không có owner | Đã sửa thiết kế — PREMISE **P-03** |
| ADR-0001 (test tập trung) | "Bộ test hồi quy cho mọi BR/FR P0" là một khối không xong được trong một sprint | Đã sửa thiết kế — PREMISE **P-04** |
| FLOW005 ALG-INC-01 + Q-01/Q-02/Q-11 | Công thức 奨励金 còn 3 câu hỏi chưa có câu trả lời | Tạo issue làm rõ (#80) — Sprint 1, đang Blocked; hướng làm tạm ở PREMISE §3 |
| ADR-0008 + Q-06 | Định dạng file kế toán chờ buổi họp giao diện | Tạo issue làm rõ (#87) — Sprint 2 |
| Không có spec về đội hình, tốc độ | Không chia được sprint | Giả định — PREMISE **L5-A1** |
| Screen spec không có API contract | Không viết được tiêu chí xong cho endpoint | Giả định — PREMISE **L5-A4** |
| 14 màn chỉ có mô tả ở screen-list | Rủi ro làm lại UI | Giả định — PREMISE **L5-A5** |
| ADR-0009 + Q-13 (せり cần 2 người trong ca) | Nếu thực tế chỉ có 1 người thì không xác nhận được | Để mở: không chặn Sprint 1–3; đã đưa vào bảng rủi ro của progress-report.md |
