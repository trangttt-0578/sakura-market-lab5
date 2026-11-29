# PREMISE — Backlog LAB-5 khác bản LAB-4 ở đâu

Bản gốc: bộ spec LAB-4 (`specs/`, hoàn tất 2026-11-28). Phần dưới chỉ ghi chỗ **khác** hoặc **bổ sung** khi break task. Spec LAB-4 không nộp lại; mã spec (SCR###, FLOW###, ADR-####, A-/Q-/G-) giữ nguyên.

## 1. Spec thêm / bỏ / sửa so với LAB-4

| # | Spec (mã / file) | Thêm / Bỏ / Sửa | Trước → sau | Vì sao | Issue bị ảnh hưởng |
|---|---|---|---|---|---|
| P-01 | SCR011 §3, SCR016 §3 | Sửa | Wireframe có 2 phần tử gắn badge "NEW" (nút 「下書き破棄」 trong form SCR011; cột 「処理結果」 trong bảng ngoại lệ SCR016), spec chưa có mã → thêm **E26 下書き破棄 (form)** vào SCR011; thêm cột 処理結果 (`exception_resolution`) vào **E09** của SCR016 | Chỗ hở phát hiện khi break: issue UI phải trỏ được tới mã phần tử để viết Định nghĩa xong; ghi chú tồn đọng cuối LAB-4 | #109 (16-6), #47 (06-4), #63 (09-3) |
| P-02 | SCR010, FLOW002 § 繰越 | Thêm | LAB-4 chỉ có mô tả thao tác 繰越 ở FLOW002 + một dòng ở screen-list, **không có spec UI** → thêm spec ngắn: nút 「繰越」 trên dòng lô (TRADE / INTAKE) mở hộp thoại xác nhận số lượng chuyển + lý do, kết quả là lô mới ở 業務日 đang mở | Khi break 05-4 không viết được tiêu chí xong cho UI; quyết định R-41 ở LAB-4 mới chốt logic | #110 (16-7), #42 (05-4), #43 (05-5) |
| P-03 | MOD001 (screen-list) + SCR014 | Sửa | MOD001 "đặc tả theo SCR014 §3 / §6" → MOD001 là **component dùng chung có owner riêng** (FE-1), SCR014 dùng lại; 4 màn khác (SCR009, SCR010, SCR016, SCR017) chỉ gọi component | Khi break thấy 5 màn cùng cần form đơn sửa; để mỗi màn tự làm thì lệch hành vi (bài học R-22 của LAB-4) | #59 (08-4), #42 (05-4), #63 (09-3), #67 (10-3) |
| P-04 | Định nghĩa xong của issue RPC (thay cho test tập trung) | Sửa | LAB-4 ADR-0001 ghi "mở rộng verify:db thành bộ test hồi quy cho mọi BR/FR P0" như một khối → **mỗi issue RPC tự mang ca test của nó**; issue 16-1 chỉ còn khung + ca E01–E03 | Review SWP (estimate.md): issue test tập trung 8 SWP kéo dài 7 sprint, không xong được trong một sprint | #104 (16-1) và mọi issue RPC |

## 2. Giả định bổ sung

| # | Giả định | Chỗ spec / RFP để ngỏ | Ảnh hưởng tới issue / estimate |
|---|---|---|---|
| L5-A1 | Đội hình: 2 BE, 3 FE (1 chuyên tablet), 1 QA, 1 PL. Sprint 2 tuần, mỗi dev ~6 giờ làm việc hiệu quả/ngày → năng lực ~75 SWP/sprint | RFP không quy định đội hình hay chu kỳ; LAB-1 chỉ tính theo MM | Chia 7 sprint; người phụ trách giả định trên Project |
| L5-A2 | 1 SWP ≈ 4 giờ dev có AI hỗ trợ (code + unit test + tự review + sửa sau review); issue ràng buộc đặc thù × 1,25 | LAB-4 không có ước lượng giờ | Toàn bộ cột giờ (estimate.md § cách quy ra giờ) |
| L5-A3 | Sprint 1 giả lập bắt đầu 2026-12-07 (sau kickoff RFP-07 ngày 2026-11-09 và 4 tuần cho phần thiết kế đã làm ở LAB-4) | RFP chỉ có mốc kickoff | Iteration trên Project, progress-report.md |
| L5-A4 | API contract (request / response) viết trong issue khi làm, theo Implementation Mapping của screen spec | LAB-4 để contract chi tiết cho LAB-5 | Đã tính trong C của issue RPC; không tách issue riêng |
| L5-A5 | 14 màn không có screen spec chi tiết làm theo screen-list + wireframe mức bố cục, PL duyệt UI trong PR | LAB-4 chỉ chi tiết 10 màn cốt lõi | Issue màn phụ chấm C2; rủi ro làm lại nhỏ |
| L5-A6 | Backlog chỉ gồm **chế tạo + test kỹ thuật**; 要件定義, UAT 6 tuần, đào tạo, hypercare 30 ngày, quản lý dự án nằm ngoài backlog | RFP tách các giai đoạn này; đề LAB-5 yêu cầu break detail design | So với LAB-1 chỉ so phần chế tạo (estimate.md) |

## 3. Hướng đã chốt

| Vấn đề | Các phương án ở LAB-4 | Phương án chốt | Vì sao |
|---|---|---|---|
| Công thức 完納奨励金 (Q-01, Q-02, Q-11 chưa trả lời) | Chờ khách trả lời rồi mới làm / làm theo giả định A-01, A-09 và tham số hóa | Làm theo RFP (110/100) với tham số `incentive_tax_factor` và bậc tỷ lệ; issue làm rõ 11-11 đặt ở **Sprint 1**, phần tính 11-3 ở **Sprint 5** | Khách có 4 sprint để trả lời; nếu đổi chỉ sửa dữ liệu tham số, không sửa mô hình |
| UI thao tác 繰越 | Nút trên SCR010 / màn riêng | Nút trên dòng lô ở SCR010 + hộp thoại (P-02) | Thao tác hiếm, không đáng thêm màn |
| Thứ tự sprint | Theo màn hình / theo phụ thuộc dữ liệu | Theo **phụ thuộc dữ liệu**: nền → tư cách + quy tắc → lô + 相対 → đơn sửa + giao hàng → đối chiếu + 奨励金 → báo cáo + migrate + NFR | 奨励金 cần giao dịch, thanh toán, khóa ngày, đơn sửa có trước; làm theo màn sẽ phải mock rồi làm lại |
| Epic có SWP riêng không | Có / không | **Không**: epic chỉ hiện tổng của issue lá; issue cha đã tách hiện tổng sub-issue và không cộng vào tổng epic | Tránh cộng hai lần trên Project |
