// Nguồn dữ liệu duy nhất của backlog LAB-5 (break từ bộ spec LAB-4, nộp 2026-11-28).
// Scope (S1–S4) và Complexity (C1–C4) do AI soạn, skill swp-scoring quy ra SWP; người review chốt ở reviewOverrides.
// Người phụ trách là vai trò giả định (không phải người thật).

export const team = {
  PL: "PL (học viên)", "BE-1": "BE-1 (backend)", "BE-2": "BE-2 (backend)",
  "FE-1": "FE-1 (frontend)", "FE-2": "FE-2 (frontend)", "FE-3": "FE-3 (frontend / tablet)", "QA-1": "QA-1",
};

// [key, tên epic, spec LAB-4, ràng buộc đặc thù (nếu có)]
export const epics = [
  ["E01", "Nền tảng & môi trường", "ADR-0001, ADR-0002, ADR-0010, architecture.md", ""],
  ["E02", "Xác thực · tài khoản · role", "F001, SCR001, SCR005, permissions-matrix.md", ""],
  ["E03", "Tư cách tham gia 許可 / 承認", "F002, SCR003, SCR004, FLOW001, ADR-0004", "許可 ≠ 承認 (2 cấp pháp lý)"],
  ["E04", "Master · lịch chợ · 業務規程 có phiên bản", "F003, F004, SCR006–008, FLOW006, ADR-0005", "業務規程 riêng của chợ"],
  ["E05", "Lô hàng & 目利き", "F005, SCR009, SCR010, FLOW002", "Giữ người ở 目利き"],
  ["E06", "相対取引 (luồng chính)", "F006, SCR011, SCR013, FLOW003", "相対 90% giá trị"],
  ["E07", "せり — ghi kết quả", "F007, SCR012, ADR-0009", "Chỉ ghi kết quả, không OCR"],
  ["E08", "Đơn sửa sau xác nhận & khóa 業務日", "F008, SCR014, SCR015, MOD001, FLOW003b, ADR-0003", ""],
  ["E09", "Giao hàng (引渡し)", "F009, SCR016, FLOW004", ""],
  ["E10", "Đối chiếu ngày · thanh toán · tranh chấp", "F010, F011, SCR017–019, FLOW005", ""],
  ["E11", "完納奨励金", "F012, SCR020, FLOW005 ALG-INC-01", "完納奨励金 (logic nhiều biến)"],
  ["E12", "Báo cáo · CSV · liên kết kế toán", "F013, SCR021, rfp-compliance-matrix §3, ADR-0008", ""],
  ["E13", "Thông báo · audit · trang chủ · xem từ bên ngoài", "F014–F017, SCR002, SCR022–024, ADR-0007", ""],
  ["E14", "Làm tiếp khi mất mạng (offline)", "F018, ADR-0006", ""],
  ["E15", "Di chuyển dữ liệu", "F019", ""],
  ["E16", "Chất lượng · NFR · sẵn sàng release", "architecture.md § NFR, compliance §4", ""],
];

// [key, epic, tiêu đề, S, C, người phụ trách, sprint (1–7), spec căn cứ, lý do chấm S/C, đặc thù?, parent]
export const issues = [
  // E01
  ["01-1", "E01", "Dựng môi trường dev/stg/prod (Vercel hnd1 + Supabase Pro Tokyo, bật PITR)", 3, 2, "BE-1", 1, "ADR-0002", "Nhiều thành phần hạ tầng nhưng làm theo hướng dẫn chuẩn", false],
  ["01-2", "E01", "CI trên PR: lint · typecheck · build · verify:db (PGlite)", 2, 2, "BE-1", 1, "ADR-0001", "Kế thừa script LAB-2, thêm workflow", false],
  ["01-3", "E01", "Khung migration to-be + quy ước RPC và mã lỗi → thông điệp tiếng Nhật", 2, 3, "BE-2", 1, "ADR-0001", "Đặt quy ước dùng cho mọi RPC sau này", false],
  ["01-4", "E01", "Trigger nền: chặn DELETE trades, audit_logs append-only, log_action chuẩn hóa (G-16)", 2, 3, "BE-2", 1, "ADR-0010, G-16", "Bất biến dữ liệu, phải đúng ngay từ đầu", false],
  ["01-5", "E01", "App shell: menu theo role, header 業務日 + trạng thái ngày, banner", 2, 2, "FE-1", 1, "screen-flow.md", "Layout dùng chung, logic ít", false],
  ["01-6", "E01", "Giám sát: uptime 02:00–10:00, cảnh báo lỗi app, notifications.alerted", 1, 2, "BE-1", 6, "NFR-OPS-01", "Cấu hình dịch vụ có sẵn", false],
  // E02
  ["02-1", "E02", "user_accounts + user_roles, viết lại RLS theo role người (G-12)", 3, 3, "BE-2", 1, "permissions-matrix.md, G-12", "Đụng RLS của mọi bảng", false],
  ["02-2", "E02", "SCR001 đăng nhập + MFA TOTP + khóa sau 5 lần sai + hết phiên 30 phút (G-20)", 3, 2, "FE-1", 1, "SCR001, NFR-SEC-01/03", "UI + hook Auth + bảng đếm", false],
  ["02-3", "E02", "Route guard theo role và MFA (GUARD-001/002)", 2, 2, "FE-1", 1, "screen-flow.md § Guard", "Middleware, ít nhánh", false],
  ["02-4", "E02", "SCR005 quản lý tài khoản / role (không tự cấp quyền cho mình)", 2, 2, "FE-2", 2, "SCR005, PERM003", "CRUD + một quy tắc SOD", false],
  // E03
  ["03-1", "E03", "Bảng qualifications + qualification_events, ràng buộc basis ↔ org_type (G-01, G-02)", 2, 3, "BE-1", 1, "ADR-0004, entities.md", "Ràng buộc pháp lý vào schema", true],
  ["03-2", "E03", "RPC chuyển trạng thái tư cách FLOW001 T1–T10 (đường khôi phục 許可 ≠ 承認)", 2, 4, "BE-1", 1, "FLOW001, PERM002", "10 transition, khác nhau theo căn cứ, có SOD", true],
  ["03-3", "E03", "Hàm qualification_check() + thông điệp phân biệt 許可 / 承認 / 一時停止 / 再審査", 2, 3, "BE-2", 1, "BR-PERM-01, ADR-0004", "Dùng ở mọi RPC xác nhận", true],
  ["03-4", "E03", "Batch 00:05 hết hạn tư cách + 06:00 danh sách sắp hết hạn", 2, 2, "BE-2", 2, "FR-PARTY-03, FLOW001 T3", "Job định kỳ đơn giản", true],
  ["03-5", "E03", "SCR003 danh sách tổ chức, lọc sắp hết hạn", 2, 2, "FE-2", 2, "SCR003", "List + filter", false],
  ["03-6", "E03", "SCR004 chi tiết tổ chức + lịch sử tư cách + hộp thoại chuyển trạng thái", 3, 3, "FE-2", 1, "SCR004", "Nhiều trạng thái hiển thị theo căn cứ và role", true],
  // E04
  ["04-1", "E04", "rule_versions + incentive_rate_tiers + rule_for()", 2, 2, "BE-1", 2, "ADR-0005, entities.md", "Schema + hàm tra cứu", false],
  ["04-2", "E04", "RPC phiên bản quy tắc FLOW006 (soạn, gửi, duyệt, từ chối, hủy, rollback; RULE-SOD/4PY/TIER)", 2, 4, "BE-1", 2, "FLOW006", "Nhiều trạng thái + giới hạn 4 lần/năm", true],
  ["04-3", "E04", "Job 00:00 kích hoạt phiên bản đến ngày hiệu lực", 1, 2, "BE-1", 2, "FLOW006 R7", "Một job", false],
  ["04-4", "E04", "SCR007 màn phiên bản: form tham số, bảng bậc tỷ lệ, so sánh khác biệt", 3, 3, "FE-1", 2, "SCR007", "Form lớn, nhiều trạng thái", true],
  ["04-5", "E04", "business_days + SCR006 lịch chợ", 2, 2, "FE-2", 2, "SCR006", "Lịch tháng + một ràng buộc", false],
  ["04-6", "E04", "SCR008 master mặt hàng / hạng / chủ hàng", 2, 1, "FE-2", 3, "SCR008", "CRUD đơn giản", false],
  // E05
  ["05-1", "E05", "lots to-be + lot_inspections + lot_adjustments, 5 trạng thái lô (G-13, G-14)", 2, 3, "BE-2", 2, "FLOW002, entities.md", "Đổi schema LAB-2 có dữ liệu", false],
  ["05-2", "E05", "RPC tạo lô · ghi 目利き · công khai · đổi cách bán", 2, 2, "BE-2", 2, "FLOW002 T1–T6", "RPC thẳng, có client_request_id", false],
  ["05-3", "E05", "SCR009 tablet nhận lô + 目利き (bản online)", 3, 2, "FE-3", 2, "SCR009", "Tablet, nút lớn, 2 chế độ", false],
  ["05-4", "E05", "SCR010 danh sách lô + nút 繰越", 3, 2, "FE-3", 3, "SCR010, FLOW002 § 繰越", "List nhiều thao tác theo role", false],
  ["05-5", "E05", "RPC 繰越 (lô mới + carried_from_lot_id, copy 目利き)", 2, 3, "BE-2", 3, "FLOW002 § 繰越, R-41", "Liên kết chéo ngày đã khóa", false],
  // E06
  ["06-1", "E06", "evaluate_trade to-be (TRD-PERM/TIER/QTY/PRICE/DAY/LIMIT, giờ giao dịch)", 2, 3, "BE-1", 3, "SCR011 §6, entities.md", "6 quy tắc, chỉ đọc", false],
  ["06-2", "E06", "rpc_confirm_trade (khóa dòng lô, sinh deliveries, chống bấm 2 lần) + 下書き破棄", 2, 4, "BE-1", 3, "FLOW003 T2/T8", "Đồng thời + kiểm tra lại toàn bộ", false],
  ["06-3", "E06", "rpc_cancel_trade T6 (chặn khi đã giao hoặc đã có thanh toán)", 1, 3, "BE-1", 3, "FLOW003 T6", "Một RPC, nhiều điều kiện chặn", false],
  ["06-4", "E06", "SCR011 form 相対 ưu tiên bàn phím + vùng kiểm tra trực tiếp", 3, 3, "FE-1", 3, "SCR011", "Luồng nhanh nhất, nhiều trạng thái lỗi", false],
  ["06-5", "E06", "SCR013 danh sách giao dịch (ẩn bản đảo, tỷ trọng 相対 / せり)", 2, 2, "FE-2", 3, "SCR013", "List + filter", false],
  ["06-6", "E06", "TRD-LIMIT 参加上限 theo ngày (advisory lock theo bên mua)", 1, 3, "BE-2", 3, "A-10, TRD-LIMIT", "Cộng dồn trong ngày có tranh chấp đồng thời", false],
  // E07
  ["07-1", "E07", "RPC nộp / xác nhận / trả kết quả せり (2 người, giờ seri_start–seri_end)", 2, 3, "BE-2", 3, "FLOW003 T3–T5, ADR-0009", "Quy tắc 2 người", false],
  ["07-2", "E07", "SCR012 tablet nhập kết quả せり + tab 確認待ち + 不落", 3, 3, "FE-3", 4, "SCR012", "Tablet, 2 vai trò trên 1 màn", false],
  // E08
  ["08-1", "E08", "Trigger khóa 業務日 trên 5 bảng + audit blocked_write", 2, 4, "BE-1", 2, "ADR-0003 §4, BR-CLOSE-01", "Ngoại lệ cho phiên áp đơn sửa, dễ hở", false],
  ["08-2", "E08", "correction_requests + correction_request_events + COR-ONE-OPEN", 2, 2, "BE-2", 4, "entities.md", "Schema + ràng buộc", false],
  ["08-3", "E08", "Xem trước & áp đơn sửa (preview_correction + rpc_decide_correction)", 3, 4, "BE-1", 4, "FLOW003b, SCR015", "Tách 4 sub-issue vì SWP 13", false],
  ["08-3a", "E08", "Áp đơn sửa giá / số lượng: bản đảo + thay thế, chuyển deliveries", 2, 4, "BE-1", 4, "FLOW003 bảng áp đơn sửa", "Tiền + số lượng + giao hàng", false, "08-3"],
  ["08-3b", "E08", "Hủy toàn bộ sau khóa (chỉ sinh bản đảo)", 1, 3, "BE-1", 4, "FLOW003 bảng áp đơn sửa", "Nhánh riêng", false, "08-3"],
  ["08-3c", "E08", "Áp đơn sửa cho lô / 目利き / lần giao / dòng đối chiếu", 2, 3, "BE-2", 4, "FLOW003 bảng áp đơn sửa", "4 loại đối tượng", false, "08-3"],
  ["08-3d", "E08", "preview_token chống duyệt theo bản xem trước đã cũ", 1, 3, "BE-1", 4, "SCR015 Implementation Mapping", "Hash trạng thái", false, "08-3"],
  ["08-4", "E08", "MOD001 form đơn sửa dùng chung + SCR014 chi tiết giao dịch", 3, 3, "FE-1", 4, "SCR014, MOD001", "Form dùng ở 5 màn", false],
  ["08-5", "E08", "SCR015 danh sách & duyệt đơn sửa (xem trước ảnh hưởng)", 3, 3, "FE-2", 4, "SCR015", "Nhiều trạng thái", false],
  // E09
  ["09-1", "E09", "deliveries / delivery_records + quy tắc DEL-QTY + RPC FLOW004", 2, 4, "BE-2", 4, "FLOW004", "6 loại ngoại lệ ảnh hưởng số lượng khác nhau", false],
  ["09-2", "E09", "Đóng ngoại lệ giao hàng (người xác nhận ≠ người ghi, gắn đơn sửa)", 2, 3, "BE-2", 4, "FLOW004 T6, PERM017", "SOD + liên kết đơn sửa", false],
  ["09-3", "E09", "SCR016 tablet giao hàng + ghi ngoại lệ", 3, 3, "FE-3", 4, "SCR016", "Tablet, nhiều trạng thái", false],
  ["09-4", "E09", "Job 15 phút cảnh báo giao hàng treo", 1, 2, "BE-1", 5, "FLOW004", "Job", false],
  // E10
  ["10-1", "E10", "rpc_start_settlement: tổng hợp đối chiếu ngày + dòng theo bên mua", 2, 3, "BE-1", 4, "FLOW005 A1, FR-SETTLE-01", "Tổng hợp nhiều nguồn", false],
  ["10-2", "E10", "Khóa / mở khóa ngày (5 điều kiện A3, A4 cần batch đã hủy)", 2, 4, "BE-1", 5, "FLOW005 A3/A4", "Điều kiện chéo nhiều module", false],
  ["10-3", "E10", "SCR017 đối chiếu ngày + danh sách chặn khóa", 3, 3, "FE-2", 5, "SCR017", "Màn nghiệp vụ dày", false],
  ["10-4", "E10", "Thanh toán FIFO to-be + SCR018 (kế thừa LAB-2)", 2, 2, "FE-1", 5, "SCR018", "Đã có prototype", false],
  ["10-5", "E10", "disputes + SCR019 tranh chấp", 2, 2, "FE-2", 5, "SCR019", "CRUD + SLA", false],
  // E11 — 完納奨励金: tách theo từng biến của công thức (yêu cầu của đề LAB-5)
  ["11-1", "E11", "[奨励金] add_business_days + 支払期日 theo phiên bản ngày giao dịch gốc", 1, 3, "BE-2", 5, "ALG-INC-01 bước 2, A-02", "Ranh giới 休市日", true],
  ["11-2", "E11", "[奨励金] Gom giao dịch logic (chuỗi origin) + 完納日 trên cả chuỗi", 2, 4, "BE-2", 5, "ALG-INC-01 bước 1–2, R-01", "Chống tính hai lần", true],
  ["11-3", "E11", "[奨励金] Bậc tỷ lệ (≥ ngưỡng) + hệ số 110/100 + làm tròn xuống một lần", 1, 4, "BE-2", 5, "ALG-INC-01 bước 4–5, BR-INC-01", "Sai 1 yên là sai tiền", true],
  ["11-4", "E11", "[奨励金] Trạng thái 保留 chặn chốt (INC-PENDING)", 1, 3, "BE-2", 5, "ALG-INC-01 bước 7", "Phụ thuộc ngày hiện tại", true],
  ["11-5", "E11", "[奨励金] rpc_calculate: lượt mới, superseded, lý do từng giao dịch", 2, 3, "BE-1", 6, "FLOW005 C1/C4", "Ghi kết quả + lịch sử", true],
  ["11-6", "E11", "[奨励金] rpc_approve: người tính ≠ người chốt, không tính lại, kiểm dữ liệu đổi", 2, 3, "BE-1", 6, "FLOW005 C3, R-34", "Sửa lỗi SOD của LAB-2", true],
  ["11-7", "E11", "[奨励金] incentive_adjustments: sinh từ đơn sửa khi kỳ gốc đã chốt, gán khi chốt kỳ sau", 2, 4, "BE-1", 6, "ALG-INC-01 bước 6b, FR-INC-03", "Xuyên module đơn sửa", true],
  ["11-8", "E11", "[奨励金] Số phải trả không âm, phần âm chuyển kỳ sau", 1, 3, "BE-2", 6, "A-11, R-43", "Một quy tắc nhưng ảnh hưởng tiền", true],
  ["11-9", "E11", "[奨励金] Bộ test vector INC-EDGE-01..03 + ca đảo / thay thế / quá hạn (PGlite)", 2, 3, "QA-1", 5, "C.3 DS-INC-EDGE-01", "Test chấp nhận của khách", true],
  ["11-10", "E11", "[奨励金] SCR020 màn tính / chốt", 3, 3, "FE-1", 6, "SCR020", "Bảng lớn + chi tiết giao dịch", true],
  ["11-11", "E11", "[奨励金] Làm rõ công thức với khách (Q-01, Q-02, Q-11)", 1, 2, "PL", 1, "PREMISE Q-01/Q-02/Q-11", "Chặn 11-3", true],
  // E12
  ["12-1", "E12", "Khung báo cáo cố định + export_batches + CSV UTF-8 BOM có metadata", 2, 3, "BE-1", 6, "08-05, export_batches", "Khung dùng cho 12 báo cáo", false],
  ["12-2", "E12", "RPT-01..06 (báo cáo ngày)", 3, 2, "BE-2", 6, "compliance §3", "6 truy vấn", false],
  ["12-3", "E12", "RPT-07..12 (奨励金, tháng, quy tắc)", 3, 2, "BE-2", 7, "compliance §3", "6 truy vấn", false],
  ["12-4", "E12", "Batch báo cáo ngày sau khóa, xong trước 11:00", 2, 3, "BE-1", 6, "FLOW005, FIG-LOAD-01", "Thời hạn cứng", false],
  ["12-5", "E12", "File kế toán IF-ACC-01 + hủy batch (voided)", 2, 3, "BE-1", 6, "ADR-0008", "Định dạng chờ Q-06", false],
  ["12-6", "E12", "SCR021 màn báo cáo / CSV", 2, 2, "FE-2", 7, "screen-list SCR021", "List + tải file", false],
  ["12-7", "E12", "Làm rõ định dạng CSV kế toán (Q-06) ở buổi họp giao diện", 1, 1, "PL", 2, "PREMISE Q-06", "Chặn 12-5", false],
  // E13
  ["13-1", "E13", "Outbox notifications + worker email, thử lại 3 lần, Critical ≤ 5 phút", 3, 3, "BE-2", 7, "ADR-0007", "Hạ tầng gửi bền vững", false],
  ["13-2", "E13", "SCR022 hộp thông báo + cấu hình người nhận", 2, 2, "FE-3", 7, "SCR022", "List + form", false],
  ["13-3", "E13", "SCR023 tìm audit log (index + partition theo tháng)", 2, 3, "FE-2", 7, "SCR023, ADR-0010", "Hiệu năng p95 ≤ 2s", false],
  ["13-4", "E13", "SCR002 trang chủ: thẻ việc cần làm theo role", 2, 2, "FE-1", 7, "SCR002", "Nhiều truy vấn đếm", false],
  ["13-5", "E13", "SCR024 xem từ bên ngoài + RLS theo tổ chức", 2, 2, "FE-3", 7, "SCR024, PERM028", "Chỉ đọc", false],
  // E14
  ["14-1", "E14", "Hàng đợi offline PWA (ADR-0006 quy ước 1–5)", 3, 4, "FE-3", 5, "ADR-0006", "Tách 3 sub-issue vì SWP 13", false],
  ["14-1a", "E14", "Service Worker + IndexedDB queue, gửi lại không trùng", 2, 4, "FE-3", 5, "ADR-0006 quy ước 1", "Idempotent + mất mạng giữa chừng", false, "14-1"],
  ["14-1b", "E14", "Thứ tự phụ thuộc lô → 目利き / ảnh (endpoint by-request)", 2, 3, "FE-3", 5, "ADR-0006 quy ước 2–3", "Phụ thuộc giữa bản ghi", false, "14-1"],
  ["14-1c", "E14", "Đăng xuất giữ hàng đợi theo người dùng", 1, 3, "FE-3", 5, "ADR-0006 quy ước 4", "Tách dữ liệu theo user", false, "14-1"],
  ["14-2", "E14", "DAY_CLOSED → 要対応 → 本日分として再登録", 2, 3, "FE-3", 6, "FLOW003 § offline sau khóa", "Xử lý xung đột", false],
  ["14-3", "E14", "Áp offline cho SCR009 / SCR012 / SCR016", 3, 3, "FE-3", 6, "SCR009, SCR012, SCR016", "3 màn", false],
  ["14-4", "E14", "Kịch bản diễn tập liên tục khi mất mạng (NFR-AVL-02)", 1, 2, "QA-1", 7, "NFR-AVL-02", "Tài liệu + chạy thử", false],
  // E15
  ["15-1", "E15", "Profiling dữ liệu cũ + quy tắc làm sạch (DS-DIRTY-01)", 2, 3, "BE-2", 6, "F019", "Dữ liệu bẩn chưa biết", false],
  ["15-2", "E15", "Wave 1: tổ chức + tư cách (tách license cũ theo loại)", 2, 3, "BE-2", 6, "F019, ADR-0004", "Ánh xạ 許可 / 承認", true],
  ["15-3", "E15", "Wave 2–3: lô, giao dịch, đối chiếu lịch sử", 3, 3, "BE-2", 7, "F019", "Khối lượng lớn", false],
  ["15-4", "E15", "Đối chiếu số dòng / số tiền + tiêu chí rollback (MIG-03/04)", 2, 2, "QA-1", 7, "MIG-03/04", "Script so khớp", false],
  // E16
  ["16-1", "E16", "Khung test hồi quy quy tắc DB (mở rộng verify:db) + ca cho E01–E03", 3, 3, "QA-1", 2, "ADR-0001, flows/", "Nhiều ca, viết dần theo sprint", false],
  ["16-2", "E16", "Load test FIG-LOAD-01 (02:30–05:00)", 2, 3, "QA-1", 7, "NFR-PERF-01/02", "Kịch bản + dữ liệu 7 năm giả lập", false],
  ["16-3", "E16", "Diễn tập khôi phục PITR (RTO 4h / RPO 15')", 2, 3, "BE-1", 7, "NFR-AVL-03", "Runbook + chạy thật", false],
  ["16-4", "E16", "Test bảo mật: MFA, RLS bên ngoài, tách quyền (SOD)", 2, 3, "QA-1", 7, "NFR-SEC-*", "Nhiều role", false],
  ["16-5", "E16", "Quality gate cho PR: AI review + người review theo checklist", 1, 2, "PL", 1, "AI-report LAB-4", "Quy trình", false],
  ["16-6", "E16", "Bổ sung mã phần tử còn thiếu ở spec LAB-4 (nút 下書き破棄 SCR011, cột 処理結果 SCR016)", 1, 1, "PL", 1, "PREMISE.md (LAB-5) dòng P-01", "Sửa spec nhỏ", false],
  ["16-7", "E16", "Làm rõ spec UI thao tác 繰越 ở SCR010 (LAB-4 chỉ có mô tả ở FLOW002)", 1, 2, "PL", 2, "PREMISE.md (LAB-5) dòng P-02", "Chặn 05-4", false],
];

// Người review (PL) chốt lại SWP sau khi đọc báo cáo của skill: [key, S mới, C mới, lý do]
// (PL duyệt 2026-11-29 trên 30 issue mẫu của skill; AI đề xuất, PL chấp nhận cả 4)
export const reviewOverrides = [
  ["16-1", 2, 3, "Bản gốc ôm test của cả dự án qua nhiều sprint (mơ hồ). Thu hẹp thành khung + ca E01–E03; test của từng RPC nằm trong Định nghĩa xong của chính issue đó"],
  ["14-3", 3, 2, "Phần khó (hàng đợi, gửi lại không trùng) đã ở 14-1a/b/c; áp vào 3 màn chỉ còn nối dây → C3 xuống C2"],
  ["10-4", 2, 3, "Skill coi là kế thừa LAB-2 (C2) nhưng to-be phân bổ theo cả chuỗi gốc → thay thế và quyết định 完納日 của 奨励金 → C3. Skill bỏ sót liên kết với E11"],
  ["03-2", 2, 3, "10 transition có SOD là quy tắc nhiều điều kiện (C3), không phải tiền / đồng thời (C4) theo thang của skill"],
];

// Mô phỏng Sprint 1 (2026-12-07 → 2026-12-18, 10 ngày làm việc). Dữ liệu giả lập, không phải tiến độ thật.
// [key, trạng thái cuối sprint, ngày hoàn thành (1–10) hoặc null, ghi chú]
export const sprint1Simulation = [
  ["16-5", "Done", 1, "Checklist review PR chốt ngày đầu"],
  ["01-2", "Done", 2, ""],
  ["16-6", "Done", 2, "Bổ sung E26 (SCR011), cột 処理結果 vào E09 (SCR016)"],
  ["01-1", "Done", 3, ""],
  ["01-3", "Done", 4, ""],
  ["01-5", "Done", 4, ""],
  ["03-1", "Done", 5, ""],
  ["01-4", "Done", 6, "Chậm 1 ngày: partition audit_logs cần quyền Supabase Pro"],
  ["02-1", "Done", 8, "Chậm 3 ngày: viết lại RLS 18 bảng lâu hơn ước tính"],
  ["02-2", "Done", 9, ""],
  ["02-3", "Done", 9, ""],
  ["03-3", "Done", 10, ""],
  ["03-2", "In Review", null, "Bắt đầu muộn vì chờ 02-1 (RLS theo role); PR đang review"],
  ["03-6", "In Progress", null, "Phụ thuộc 03-2; mới xong layout + lịch sử"],
  ["11-11", "Blocked", null, "Khách chưa trả lời Q-02 (110/100 hay theo thuế suất gốc)"],
];
