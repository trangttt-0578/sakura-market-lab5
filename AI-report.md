# AI-report — Cách dùng AI trong LAB-5

Công cụ: **Claude Code** (VS Code, model Claude Opus 5.5) trong workspace có Takumi Agent Kit. Một phiên chính làm toàn bộ; không dùng agent con lần này (bài học từ LAB-4: chạy song song sinh lệch dữ liệu mẫu và tốn ~1,4 triệu token).

## 1. Skill và prompt cho từng việc

| Việc | Skill / công cụ | Cách viết prompt / cách làm |
|---|---|---|
| **Break task** | Đọc trực tiếp bộ spec LAB-4 (feature-list, screen-list, flows, ADR, gap list G-01…G-20) | Prompt gốc = dán đề LAB-5. AI dựng một file dữ liệu duy nhất `backlog/backlog-data.mjs`: mỗi issue bắt buộc có **spec căn cứ** + **lý do chấm**, epic theo nhóm tính năng LAB-4, thứ tự sprint theo phụ thuộc dữ liệu. Yêu cầu riêng của đề (tách 完納奨励金) được viết thành ràng buộc: "tách theo từng biến của ALG-INC-01, mỗi biến một issue" |
| **Chấm SWP** | Skill tự viết [`skills/swp-scoring`](skills/swp-scoring/SKILL.md) | Lớp không phát skill chấm SWP (đã tìm trong kit, skill đồng bộ, plugin) → học viên chọn tự viết. Skill gồm: thang S1–S4 × C1–C4 có mô tả từng mức, ma trận SWP, quy tắc "13 = phải tách", 5 tiêu chí chọn issue mẫu cho người review, xuất HTML. AI chấm S/C, script tính SWP — để AI không "chọn số đẹp" cho từng issue |
| **Quy ra giờ** | Hằng số trong skill | Một quy tắc: SWP × 4h × hệ số (1,25 cho ràng buộc đặc thù). Giờ do script tính, không gõ tay |
| **Báo cáo tiến độ** | Script `simulate-sprint-1-burndown.mjs` + `render-markdown-tables.mjs` | Dữ liệu giả lập Sprint 1 ghi trong backlog-data (trạng thái + ngày xong + ghi chú từng issue). Script sinh burndown SVG + bảng; AI viết phần diễn giải và rủi ro, có kiểm lịch thực tế (年末年始, Tết) |
| **Ghi SWP lên Project** | Script `push-backlog-to-github.mjs` do phiên Claude Code chạy qua `gh` CLI | Ghi SWP **sau** khi PL chốt mẫu review (thứ tự bắt buộc trong SKILL.md §5). Script tạo issue → sub-issue → Project → field (SWP đã review, giờ, phụ trách, loại, Iteration, Status) → giá trị. Mỗi bước ghi `backlog/github-state.json` để chạy lại không tạo trùng |

## 2. Review output của AI

### Con người review ở những bước nào
| Bước | Học viên quyết định |
|---|---|
| Trước khi làm | Chọn **tự viết skill SWP** (vì lớp không phát), chọn tên và chế độ public của repo, mã học viên tạm |
| Chốt SWP | Đọc 4 đề xuất sửa điểm trong số 30 issue mẫu skill chọn → **chấp nhận cả 4** (16-1, 14-3, 10-4, 03-2) |
| Quyền GitHub | Tự cấp quyền `project` cho `gh` (đăng nhập trình duyệt) |
| Sau khi đẩy lên GitHub | Tự thêm view Board cho Project (API không hỗ trợ tạo view); mở thử repo, Project, trang HTML bằng cửa sổ ẩn danh |

Các bước còn lại (đọc 30 issue mẫu, kiểm tra số liệu, rà rủi ro) do AI làm và ghi lại dưới đây.

### Vấn đề phát hiện trong output của AI và cách xử lý
| # | Vấn đề | Phát hiện ở đâu | Xử lý |
|---|---|---|---|
| 1 | **Skill chấm thiếu liên kết chéo**: 10-4 (thanh toán FIFO) bị chấm C2 vì "kế thừa LAB-2", trong khi to-be quyết định 完納日 của 奨励金 | Review mẫu | PL nâng lên 5 SWP |
| 2 | **Issue mơ hồ lọt qua quy tắc độ hạt**: 16-1 "bộ test hồi quy cho mọi BR/FR" chỉ 8 SWP nhưng kéo dài 7 sprint | Review mẫu | Thu hẹp phạm vi + đưa test vào Định nghĩa xong (PREMISE P-04) |
| 3 | **Quá tải sprint**: lần chấm đầu Sprint 6 = 85 SWP > năng lực 75 | Kiểm tổng theo sprint | Dời 13-1, 12-6 sang Sprint 7 |
| 4 | **Liên kết sai trên GitHub**: nội dung issue viết "#16-5" sẽ bị GitHub hiểu là issue số 16 | Đọc lại mẫu nội dung trước khi đẩy | Đổi thành "issue [16-5]" |
| 5 | **Mạng ngắt giữa lúc tạo issue**: issue #50 đã tạo nhưng chưa ghi trạng thái → chạy lại sẽ trùng | Log script | Ghi tay #50 sau khi kiểm tiêu đề; thêm bước đối chiếu đầu script và mở rộng danh sách lỗi được thử lại |
| 6 | **Báo cáo tiến độ dễ tô hồng**: số burndown là giả lập, có thể đọc nhầm thành tiến độ thật; và "77%" nghe ổn nhưng kéo dài ra là trễ ~2 sprint | Tự rà báo cáo | Ghi rõ "dữ liệu giả lập" ở đầu báo cáo và trên hình; thêm dự báo theo tốc độ thật (R-2) thay vì chỉ báo % hoàn thành |
| 7 | **Lịch sprint bỏ qua ngày nghỉ**: iteration 14 ngày đều nhau không tính 年末年始 (khách) và Tết (đội VN) | Khi viết rủi ro | Thêm R-4, R-5 với hành động cụ thể |
| 8 | **Không tin "script chạy xong" = Project đúng**: cần bằng chứng field trên Project khớp dữ liệu | Sau khi đẩy | Viết `verify-project-against-backlog.mjs` đọc ngược Project: 110/110 item, tổng 441 SWP / 1.866 giờ, Status, Iteration, Loại, Phụ trách đều khớp. Lần chạy thử đầu bắt được chính lỗi của script kiểm tra (điều kiện "Loại = Epic" luôn đúng vì tiêu đề epic có chữ "Epic") → sửa lại cho chặt |
| 9 | **Đẩy chậm do giới hạn API của GitHub**: 6 lệnh / item → ~17–56 giây / item, tổng ~55 phút | Log script | Chấp nhận lần này (không đổi giữa chừng để tránh lệch trạng thái). Làm thật: gom các lệnh đặt field vào một mutation GraphQL |

## 3. Điểm đặc biệt trong cách dùng AI

**Chỗ tin là hiệu quả**
- **Một nguồn dữ liệu, mọi thứ sinh từ đó**: backlog-data → HTML chấm điểm → issue trên GitHub → field Project → bảng trong Markdown. Sửa một chỗ, chạy lại là mọi nơi khớp; không có chuyện Project ghi 5 SWP mà estimate.md ghi 8.
- **AI chấm S/C có thang mô tả, còn số do script tính** → người review chỉ cần đọc "S2 × C4 vì đồng thời + tiền" để phản biện, không phải cãi nhau về con số.
- **Skill tự chọn mẫu theo rủi ro** (30/94) thay vì bắt người đọc cả 94 issue, và báo cáo hiện "Skill chấm" cạnh "Người chốt" để thấy rõ chỗ người can thiệp.
- **Script chạy lại được sau khi bị ngắt** — đúng bài học khi LAB-4 bị tắt máy giữa chừng; lần này mạng ngắt thật ở issue #50 và cứu được trong vài phút.

**Chỗ chưa tốt, cần cải thiện khi làm thật**
- **Hằng số 4h / SWP là giả định chưa kiểm**; Sprint 1 giả lập cho thấy có thể sai đáng kể. Làm thật phải hiệu chỉnh theo tốc độ đo được sau 2 sprint.
- **Người review chỉ duyệt 4 đề xuất do AI đưa ra**, chưa tự đọc 26 issue còn lại. AI vừa chấm vừa chọn mẫu vừa đề xuất sửa → có nguy cơ cùng một điểm mù. Làm thật nên để người review tự chọn thêm vài issue ngẫu nhiên ngoài mẫu.
- **Tiến độ là giả lập**: chưa luyện được việc đối chiếu báo cáo với dữ liệu thật (commit, PR, CI) — phần quan trọng nhất của câu neo P2-11.
- **Người phụ trách là vai trò giả định** (BE-1, FE-2…), chỉ có ở field của Project, chưa dùng được tính năng Assignee của GitHub.
