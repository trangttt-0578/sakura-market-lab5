# Estimate — SWP và giờ

**Báo cáo HTML của skill chấm SWP:** [`reports/swp-report.html`](reports/swp-report.html) · bản xem trực tiếp (GitHub Pages): https://trangttt-0578.github.io/sakura-market-lab5/reports/swp-report.html

Skill: [`skills/swp-scoring`](skills/swp-scoring/SKILL.md) (tự viết — lớp không phát skill chấm SWP). Scope S1–S4 × Complexity C1–C4 → SWP theo ma trận 1 / 2 / 3 / 5 / 8 / 13; 13 = phải tách.

## 1. Issue mẫu skill chọn để kiểm

Skill chọn **30 / 94 issue** theo 5 tiêu chí (8 SWP sát ngưỡng tách; ràng buộc đặc thù + C4; S và C lệch nhau; issue cha đã tách; epic chưa có mẫu). PL đọc từng issue mẫu, đối chiếu spec LAB-4, chốt ngày 2026-11-29: **sửa 4, giữ 26**.

<!-- TABLE:sample -->
| Issue | Vì sao skill chọn | Skill chấm (S × C → SWP) | Bạn chốt | Lý do |
|---|---|---|---|---|
| #23 02-1 user_accounts + user_roles, viết lại RLS theo role người (G-12) | 8 SWP — sát ngưỡng phải tách | S3 × C3 → 8 | giữ 8 | Giữ: Đụng RLS của mọi bảng |
| #28 03-2 RPC chuyển trạng thái tư cách FLOW001 T1–T10 (đường khôi phục 許可 ≠ 承認) | 8 SWP — sát ngưỡng phải tách; Ràng buộc đặc thù + C4 | S2 × C4 → 8 | **S2 × C3 → 5** | 10 transition có SOD là quy tắc nhiều điều kiện (C3), không phải tiền / đồng thời (C4) theo thang của skill |
| #32 03-6 SCR004 chi tiết tổ chức + lịch sử tư cách + hộp thoại chuyển trạng thái | 8 SWP — sát ngưỡng phải tách | S3 × C3 → 8 | giữ 8 | Giữ: Nhiều trạng thái hiển thị theo căn cứ và role |
| #34 04-2 RPC phiên bản quy tắc FLOW006 (soạn, gửi, duyệt, từ chối, hủy, rollback; RULE-SOD/4PY/TIER) | 8 SWP — sát ngưỡng phải tách; Ràng buộc đặc thù + C4 | S2 × C4 → 8 | giữ 8 | Giữ: Nhiều trạng thái + giới hạn 4 lần/năm |
| #36 04-4 SCR007 màn phiên bản: form tham số, bảng bậc tỷ lệ, so sánh khác biệt | 8 SWP — sát ngưỡng phải tách | S3 × C3 → 8 | giữ 8 | Giữ: Form lớn, nhiều trạng thái |
| #45 06-2 rpc_confirm_trade (khóa dòng lô, sinh deliveries, chống bấm 2 lần) + 下書き破棄 | 8 SWP — sát ngưỡng phải tách | S2 × C4 → 8 | giữ 8 | Giữ: Đồng thời + kiểm tra lại toàn bộ |
| #47 06-4 SCR011 form 相対 ưu tiên bàn phím + vùng kiểm tra trực tiếp | 8 SWP — sát ngưỡng phải tách | S3 × C3 → 8 | giữ 8 | Giữ: Luồng nhanh nhất, nhiều trạng thái lỗi |
| #51 07-2 SCR012 tablet nhập kết quả せり + tab 確認待ち + 不落 | 8 SWP — sát ngưỡng phải tách | S3 × C3 → 8 | giữ 8 | Giữ: Tablet, 2 vai trò trên 1 màn |
| #52 08-1 Trigger khóa 業務日 trên 5 bảng + audit blocked_write | 8 SWP — sát ngưỡng phải tách | S2 × C4 → 8 | giữ 8 | Giữ: Ngoại lệ cho phiên áp đơn sửa, dễ hở |
| #54 08-3 Xem trước & áp đơn sửa (preview_correction + rpc_decide_correction) | Issue cha đã tách — kiểm tách đúng chỗ | S3 × C4 → 13 | giữ 13 | Giữ: Tách 4 sub-issue vì SWP 13 |
| #55 08-3a Áp đơn sửa giá / số lượng: bản đảo + thay thế, chuyển deliveries | 8 SWP — sát ngưỡng phải tách | S2 × C4 → 8 | giữ 8 | Giữ: Tiền + số lượng + giao hàng |
| #59 08-4 MOD001 form đơn sửa dùng chung + SCR014 chi tiết giao dịch | 8 SWP — sát ngưỡng phải tách | S3 × C3 → 8 | giữ 8 | Giữ: Form dùng ở 5 màn |
| #60 08-5 SCR015 danh sách & duyệt đơn sửa (xem trước ảnh hưởng) | 8 SWP — sát ngưỡng phải tách | S3 × C3 → 8 | giữ 8 | Giữ: Nhiều trạng thái |
| #61 09-1 deliveries / delivery_records + quy tắc DEL-QTY + RPC FLOW004 | 8 SWP — sát ngưỡng phải tách | S2 × C4 → 8 | giữ 8 | Giữ: 6 loại ngoại lệ ảnh hưởng số lượng khác nhau |
| #63 09-3 SCR016 tablet giao hàng + ghi ngoại lệ | 8 SWP — sát ngưỡng phải tách | S3 × C3 → 8 | giữ 8 | Giữ: Tablet, nhiều trạng thái |
| #66 10-2 Khóa / mở khóa ngày (5 điều kiện A3, A4 cần batch đã hủy) | 8 SWP — sát ngưỡng phải tách | S2 × C4 → 8 | giữ 8 | Giữ: Điều kiện chéo nhiều module |
| #67 10-3 SCR017 đối chiếu ngày + danh sách chặn khóa | 8 SWP — sát ngưỡng phải tách | S3 × C3 → 8 | giữ 8 | Giữ: Màn nghiệp vụ dày |
| #71 11-2 [奨励金] Gom giao dịch logic (chuỗi origin) + 完納日 trên cả chuỗi | 8 SWP — sát ngưỡng phải tách; Ràng buộc đặc thù + C4 | S2 × C4 → 8 | giữ 8 | Giữ: Chống tính hai lần |
| #72 11-3 [奨励金] Bậc tỷ lệ (≥ ngưỡng) + hệ số 110/100 + làm tròn xuống một lần | Ràng buộc đặc thù + C4; S và C lệch nhau | S1 × C4 → 5 | giữ 5 | Giữ: Sai 1 yên là sai tiền |
| #76 11-7 [奨励金] incentive_adjustments: sinh từ đơn sửa khi kỳ gốc đã chốt, gán khi chốt kỳ sau | 8 SWP — sát ngưỡng phải tách; Ràng buộc đặc thù + C4 | S2 × C4 → 8 | giữ 8 | Giữ: Xuyên module đơn sửa |
| #79 11-10 [奨励金] SCR020 màn tính / chốt | 8 SWP — sát ngưỡng phải tách | S3 × C3 → 8 | giữ 8 | Giữ: Bảng lớn + chi tiết giao dịch |
| #88 13-1 Outbox notifications + worker email, thử lại 3 lần, Critical ≤ 5 phút | 8 SWP — sát ngưỡng phải tách | S3 × C3 → 8 | giữ 8 | Giữ: Hạ tầng gửi bền vững |
| #93 14-1 Hàng đợi offline PWA (ADR-0006 quy ước 1–5) | Issue cha đã tách — kiểm tách đúng chỗ | S3 × C4 → 13 | giữ 13 | Giữ: Tách 3 sub-issue vì SWP 13 |
| #94 14-1a Service Worker + IndexedDB queue, gửi lại không trùng | 8 SWP — sát ngưỡng phải tách | S2 × C4 → 8 | giữ 8 | Giữ: Idempotent + mất mạng giữa chừng |
| #98 14-3 Áp offline cho SCR009 / SCR012 / SCR016 | 8 SWP — sát ngưỡng phải tách | S3 × C3 → 8 | **S3 × C2 → 5** | Phần khó (hàng đợi, gửi lại không trùng) đã ở 14-1a/b/c; áp vào 3 màn chỉ còn nối dây → C3 xuống C2 |
| #102 15-3 Wave 2–3: lô, giao dịch, đối chiếu lịch sử | 8 SWP — sát ngưỡng phải tách | S3 × C3 → 8 | giữ 8 | Giữ: Khối lượng lớn |
| #104 16-1 Khung test hồi quy quy tắc DB (mở rộng verify:db) + ca cho E01–E03 | 8 SWP — sát ngưỡng phải tách | S3 × C3 → 8 | **S2 × C3 → 5** | Bản gốc ôm test của cả dự án qua nhiều sprint (mơ hồ). Thu hẹp thành khung + ca E01–E03; test của từng RPC nằm trong Định nghĩa xong của chính issue đó |
| #17 01-1 Dựng môi trường dev/stg/prod (Vercel hnd1 + Supabase Pro Tokyo, bật PITR) | Epic chưa có mẫu — lấy issue SWP cao nhất | S3 × C2 → 5 | giữ 5 | Giữ: Nhiều thành phần hạ tầng nhưng làm theo hướng dẫn chuẩn |
| #39 05-1 lots to-be + lot_inspections + lot_adjustments, 5 trạng thái lô (G-13, G-14) | Epic chưa có mẫu — lấy issue SWP cao nhất | S2 × C3 → 5 | giữ 5 | Giữ: Đổi schema LAB-2 có dữ liệu |
| #81 12-1 Khung báo cáo cố định + export_batches + CSV UTF-8 BOM có metadata | Epic chưa có mẫu — lấy issue SWP cao nhất | S2 × C3 → 5 | giữ 5 | Giữ: Khung dùng cho 12 báo cáo |
<!-- /TABLE:sample -->

**Vì sao giữ nguyên 26 issue**: điểm khớp với spec căn cứ (số trạng thái, số quy tắc, có tiền / đồng thời hay không); các issue 8 SWP đều là một màn nghiệp vụ dày hoặc một RPC có tiền / đồng thời — tách thêm sẽ cắt ngang một quy tắc. Issue cha 08-3 và 14-1 tách đúng chỗ: theo loại đối tượng và theo quy ước của ADR-0006. Tổng sub-issue (19 và 16 SWP) lớn hơn 13 vì tách ra lộ thêm phần việc (preview_token, đăng xuất giữ hàng đợi) — chấp nhận, không ép về 13.

## 2. Cách quy ra giờ

**Cách chọn: quy ước đổi SWP ra giờ** (không ước trực tiếp từng issue).
- **Vì sao**: 94 issue mà ước giờ trực tiếp thì mỗi issue một cảm giác, khó kiểm. Một quy tắc cố định cho phép người review chỉ kiểm S và C (có thang mô tả rõ), còn giờ là hệ quả. Khi biết tốc độ thật sau Sprint 1–2 thì chỉ cần chỉnh một hằng số.
- **Quy tắc**: `giờ = SWP × 4h × hệ số`, làm tròn lên 0,5h.
  - 4h / SWP = một dev có AI hỗ trợ, gồm code + unit test + tự review + sửa sau review (giả định PREMISE L5-A2).
  - Hệ số **1,25** cho issue gắn cờ ràng buộc đặc thù (完納奨励金, 許可/承認, 業務規程): cộng giờ đối chiếu nghiệp vụ và test biên. Còn lại 1,0.
  - Issue cha đã tách: giờ = tổng giờ sub-issue; không cộng vào tổng epic.
- **Áp dụng nhất quán**: giờ do script tính (`score-backlog.mjs`), không ai gõ tay; cùng giá trị được ghi vào field "Giờ ước lượng" trên Project và vào báo cáo HTML.

## 3. Tổng theo epic

<!-- TABLE:epic-totals -->
| Epic | Số issue | Tổng SWP | Tổng giờ | Ghi chú |
|---|---|---|---|---|
| #1 E01 Nền tảng & môi trường | 6 | 23 | 92 |  |
| #2 E02 Xác thực · tài khoản · role | 4 | 19 | 76 |  |
| #3 E03 Tư cách tham gia 許可 / 承認 | 6 | 29 | 142 | Đặc thù: 許可 ≠ 承認 (2 cấp pháp lý) |
| #4 E04 Master · lịch chợ · 業務規程 có phiên bản | 6 | 26 | 120 | Đặc thù: 業務規程 riêng của chợ |
| #5 E05 Lô hàng & 目利き | 5 | 23 | 92 | Đặc thù: Giữ người ở 目利き |
| #6 E06 相対取引 (luồng chính) | 6 | 30 | 120 | Đặc thù: 相対 90% giá trị |
| #7 E07 せり — ghi kết quả | 2 | 13 | 52 | Đặc thù: Chỉ ghi kết quả, không OCR |
| #8 E08 Đơn sửa sau xác nhận & khóa 業務日 | 9 | 46 | 184 |  |
| #9 E09 Giao hàng (引渡し) | 4 | 23 | 92 |  |
| #10 E10 Đối chiếu ngày · thanh toán · tranh chấp | 5 | 29 | 116 |  |
| #11 E11 完納奨励金 | 11 | 55 | 275 | Đặc thù: 完納奨励金 (logic nhiều biến) |
| #12 E12 Báo cáo · CSV · liên kết kế toán | 7 | 29 | 116 |  |
| #13 E13 Thông báo · audit · trang chủ · xem từ bên ngoài | 5 | 22 | 88 |  |
| #14 E14 Làm tiếp khi mất mạng (offline) | 7 | 28 | 112 |  |
| #15 E15 Di chuyển dữ liệu | 4 | 21 | 89 |  |
| #16 E16 Chất lượng · NFR · sẵn sàng release | 7 | 25 | 100 |  |
| **Tổng** | 94 | **441** | **1,866** | ≈ 233.3 MD |
<!-- /TABLE:epic-totals -->

## 4. So với estimate LAB-1

LAB-1 ước phần **chế tạo** 287 MD (màn hình theo S/M/L + hạng mục backend, tính từ bản tóm tắt đề). LAB-5 so cùng phần chế tạo (giờ ÷ 8 = MD); các giai đoạn ngoài chế tạo không so (PREMISE L5-A6).

<!-- TABLE:lab1-compare -->
| Phần | LAB-1 | LAB-5 | Chênh | Vì sao |
|---|---|---|---|---|
| FN01 Xác thực & phân quyền (gồm 2 cấp tư cách) | 34 MD | 27.3 MD (E02, E03) | -6.8 MD | Tư cách tách bảng riêng + 10 transition (ADR-0004, PREMISE LAB-4 §4) |
| FN02 Master & 業務規程 | 42 MD | 15 MD (E04) | -27 MD | Import Excel master (FT10) bỏ; thêm maker-checker, rollback, giới hạn 4 lần/năm |
| FN03 Nhập hàng & niêm yết | 18 MD | 11.5 MD (E05) | -6.5 MD | Thêm 5 trạng thái lô, 繰越; màn tablet đã có ở prototype LAB-2 |
| FN04 相対取引 (gồm sửa / hủy) | 36 MD | 38 MD (E06, E08) | +2 MD | Sửa tại chỗ → đơn sửa có duyệt + bản đảo / thay thế + khóa ngày (ADR-0003) |
| FN05 せり (gồm offline) | 28 MD | 20.5 MD (E07, E14) | -7.5 MD | Bỏ lịch phiên + bảng tiến độ (せり 10%); offline mở rộng sang nhận lô, giao hàng |
| FN06 仲卸 – 買出人 | 18 MD | — | -18 MD | Chuyển Option OPT-01 (SCOPE-OUT-04) — PREMISE LAB-4 §3 |
| FN07 Thanh toán, hóa đơn, công nợ | 36 MD | 14.5 MD (E10) | -21.5 MD | Bỏ hóa đơn / PDF (BE04 12 MD); thêm đối chiếu ngày, khóa ngày, tranh chấp |
| FN08 完納奨励金 | 29 MD | 34.4 MD (E11) | +5.4 MD | Tách 11 issue; thêm giao dịch logic, chênh lệch kỳ sau, test vector — RFP chi tiết hơn tóm tắt |
| FN09 Công bố & báo cáo | 18 MD | 14.5 MD (E12) | -3.5 MD | Bỏ trang công bố (OPT-03); thêm 12 báo cáo cố định + file kế toán |
| FN10 Quản trị, thông báo, NFR, hạ tầng | 28 MD | 35 MD (E01, E13, E16) | +7 MD | Thêm MFA, audit tìm kiếm, diễn tập khôi phục, load test, quality gate |
| (mới) Giao hàng | — | 11.5 MD (E09) | +11.5 MD | RFP FR-DEL-01..05; LAB-1 không có |
| (mới) Di chuyển dữ liệu | — | 11.1 MD (E15) | +11.1 MD | LAB-1 tính trong 移行 ngoài chế tạo; LAB-5 đưa vào backlog |
| **Tổng chế tạo** | **287 MD** | **233.3 MD** | **-53.8 MD** | Xem giải thích bên dưới bảng |
<!-- /TABLE:lab1-compare -->

**Vì sao tổng giảm dù phạm vi nghiệp vụ tăng**:
1. **Phạm vi bỏ** theo RFP (PREMISE LAB-4 §3): FN06 仲卸 – 買出人 (18 MD), hóa đơn + PDF (BE04 12 MD), trang công bố, import Excel master.
2. **Prototype LAB-2 dùng lại**: nhận lô, 相対, thanh toán FIFO, RLS, PGlite test đã chạy được — issue chỉ còn phần to-be.
3. **Đơn vị khác**: LAB-1 tính theo màn hình (S = 3 MD, M = 6, L = 12) chưa tính có AI hỗ trợ; LAB-5 tính theo 4h / SWP có AI hỗ trợ (L5-A2). Đây là giả định lớn nhất — sẽ hiệu chỉnh sau Sprint 1–2 (Sprint 1 giả lập chỉ đạt 77% kế hoạch, xem progress-report.md).
4. **Phạm vi thêm** bù lại một phần: giao hàng (E09), đối chiếu + khóa ngày + tranh chấp, đơn sửa có duyệt, di chuyển dữ liệu, NFR (diễn tập khôi phục, load test, test bảo mật).

Phần tăng mạnh nhất là **完納奨励金 (FN08 → E11)**: RFP cố định nhiều biến hơn bản tóm tắt (110/100, bậc tỷ lệ, chênh lệch kỳ sau, không âm), và đề LAB-5 yêu cầu tách nhỏ, nên ước lượng chi tiết hơn và có hệ số đặc thù.
