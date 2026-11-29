# Báo cáo tiến độ — Sprint 1

**Iteration trên Project:** `Sprint 1` · **Khoảng thời gian (giả lập):** 2026-12-07 → 2026-12-18 (10 ngày làm việc; iteration 14 ngày 12/07–12/20)
**Lưu ý:** tiến độ là **dữ liệu giả lập** để luyện cách báo cáo (dự án chưa chạy thật). Dữ liệu ở [`backlog/backlog-data.mjs`](backlog/backlog-data.mjs) mục `sprint1Simulation`, trạng thái trên Project được đặt theo đúng dữ liệu này.

## 1. Trạng thái

<!-- TABLE:sprint-status -->
| Trạng thái | Số issue | Tổng SWP | Ghi chú |
|---|---|---|---|
| Done | 12 | 50 | #17, #18, #19, #20, #21, #23, #24, #25, #27, #29, #108, #109 — #20: Chậm 1 ngày: partition audit_logs cần quyền Supabase Pro; #23: Chậm 3 ngày: viết lại RLS 18 bảng lâu hơn ước tính; #108: Checklist review PR chốt ngày đầu; #109: Bổ sung E26 (SCR011), cột 処理結果 vào E09 (SCR016) |
| In Review | 1 | 5 | #28 — #28: Bắt đầu muộn vì chờ 02-1 (RLS theo role); PR đang review |
| In Progress | 1 | 8 | #32 — #32: Phụ thuộc 03-2; mới xong layout + lịch sử |
| Blocked | 1 | 2 | #80 — #80: Khách chưa trả lời Q-02 (110/100 hay theo thuế suất gốc) |
| **Tổng Sprint 1** | 15 | **65** | Hoàn thành 50/65 SWP (77%) |
<!-- /TABLE:sprint-status -->

**Đọc nhanh**: nền tảng (E01) và xác thực (E02) xong đủ. Tư cách 許可 / 承認 (E03) xong phần dữ liệu và hàm kiểm tra, nhưng RPC chuyển trạng thái và màn SCR004 chưa xong → **chuyển 13 SWP sang Sprint 2**. Issue làm rõ công thức 奨励金 bị chặn vì khách chưa trả lời.

## 2. Burndown

![Sprint 1 burndown](reports/sprint-1-burndown.svg)

<!-- TABLE:burndown -->
| Ngày | Lý tưởng (SWP còn) | Thực tế (SWP còn) | Lệch |
|---|---|---|---|
| D0 | 65 | 65 | 0 |
| D1 (12/07) | 58.5 | 63 | +4.5 |
| D2 (12/08) | 52 | 59 | +7 |
| D3 (12/09) | 45.5 | 54 | +8.5 |
| D4 (12/10) | 39 | 46 | +7 |
| D5 (12/11) | 32.5 | 41 | +8.5 |
| D6 (12/14) | 26 | 36 | +10 |
| D7 (12/15) | 19.5 | 36 | +16.5 |
| D8 (12/16) | 13 | 28 | +15 |
| D9 (12/17) | 6.5 | 20 | +13.5 |
| D10 (12/18) | 0 | 15 | +15 |
<!-- /TABLE:burndown -->

**Lệch kế hoạch ở đâu**:
- **D1–D5 bám sát**: issue nền (môi trường, CI, quy ước RPC, app shell) nhỏ và độc lập, xong đúng dự kiến.
- **D6–D7 đi ngang**: 02-1 (viết lại RLS theo role cho 18 bảng, 8 SWP) chậm 3 ngày, đường thực tế nằm ngang 2 ngày liền. Issue này chặn 03-2 nên lệch lan sang E03.
- **D8–D10 dốc lại nhưng không về 0**: 02-1, 02-2, 02-3, 03-3 cùng xong cuối sprint. 03-2 bắt đầu muộn nên chỉ tới được bước review; 03-6 phụ thuộc 03-2 nên còn dở.
- **Kết quả**: xong 50 / 65 SWP (77%). Nếu tốc độ thật là ~50 SWP / sprint thay vì 75 như giả định, 391 SWP còn lại cần ~8 sprint thay vì 6 → **mốc bắt đầu UAT (sau Sprint 7, 2027-03-14) có nguy cơ trễ khoảng 2 sprint**. Một sprint là quá ít để kết luận — xem rủi ro R-2.

## 3. Rủi ro trễ tiến độ

| # | Rủi ro | Issue | Ảnh hưởng tới mốc nào | Hành động | Ai làm, khi nào |
|---|---|---|---|---|---|
| R-1 | Khách chưa trả lời Q-02 (hệ số 110/100 hay theo thuế suất gốc) và Q-01, Q-11 | 11-11 (Blocked) → chặn 11-3 | "奨励金 chạy đúng test vector của khách" — cuối Sprint 5 (2027-02-14) | BrSE nhắc khách, đặt hạn trả lời 2026-12-25. Quá hạn thì làm theo RFP (110/100) với tham số, ghi rủi ro vào báo cáo gửi khách | PL + BrSE, trước 2026-12-25 |
| R-2 | Tốc độ thật (50 SWP) thấp hơn giả định (75 SWP) | Toàn backlog | Bắt đầu UAT sau Sprint 7 (2027-03-14) | Ước lượng lại sau Sprint 2. Nếu tốc độ < 60: đề xuất với khách (a) đẩy SCR022–024 và RPT-07..12 (12-3) sang sau go-live, hoặc (b) thêm 1 BE từ Sprint 4 | PL, buổi review cuối Sprint 2 (2027-01-03) |
| R-3 | Chuyển 13 SWP (03-2, 03-6) + 2 SWP (11-11) sang Sprint 2 → Sprint 2 thành 77 SWP, vượt năng lực | 03-2, 03-6, 11-11, 03-5, 04-6 | Mốc "tư cách + quy tắc chạy được" — cuối Sprint 2 | Sprint 2 planning: chuyển 03-5 (3 SWP) và 04-6 (2 SWP) sang Sprint 3 | PL, Sprint 2 planning 2026-12-21 |
| R-4 | 年末年始: khách nghỉ khoảng 12/29–1/3, đúng Sprint 2 | 12-7 (họp định dạng CSV kế toán, Q-06) → 12-5 | File kế toán IF-ACC-01 — Sprint 6 | Đặt lịch buổi họp giao diện trước 2026-12-25 | PL + BrSE, tuần 12/21 |
| R-5 | **Tết Nguyên đán 2027 (khoảng 02/05–02/10) rơi vào Sprint 5** (02/01–02/14), đúng sprint làm lõi 奨励金 (11-1…11-4, 11-9) | 11-1, 11-2, 11-3, 11-4, 11-9, 10-2 | "奨励金 chạy đúng test vector" — cuối Sprint 5 | Năng lực Sprint 5 coi như ~60%. Kéo 11-1 và 11-9 lên Sprint 4, dời 10-5 (tranh chấp) sang Sprint 6 | PL, Sprint 4 planning 2027-01-18 |
| R-6 | 02-1 chậm 3 ngày cho thấy việc đụng RLS bị ước thấp | 13-5, 16-4 (RLS bên ngoài, test bảo mật) | Sprint 7 | Ghi bài học vào retro; chấm lại C của 13-5, 16-4 khi planning Sprint 6 | BE-2 (retro Sprint 1), PL |
| R-7 | Q-13: せり có thể chỉ có 1 người trong ca → không xác nhận 2 người được | 07-1, 07-2 | Sprint 3–4 | BrSE hỏi khách quy trình thực tế trước Sprint 3; phương án dự phòng: cho người xác nhận là ROLE-TRADE ở PC bàn quản lý | PL + BrSE, trước 2027-01-04 |
