# Nhật ký giao việc Todo

## Trước khi giao

Bài làm dùng Codex theo chỉ dẫn dùng model hiện tại. Phần dưới là đối thoại mô phỏng theo chỉ dẫn tự đóng vai, do Codex soạn.

| Câu hỏi của người mới | Chị Linh (mô phỏng) |
|---|---|
| Gõ lệnh thế nào và xem cho ai? | Dùng `node src/app.js YYYY-MM-DD --today` để xem cho cả nhóm. Các cách gọi báo cáo chung và báo cáo riêng vẫn dùng như trước. |
| Việc chưa giao và việc đã xong xử lý thế nào? | Lấy việc còn mở có hạn đúng ngày. Giữ việc chưa giao với nhãn `Chưa giao` và giữ thứ tự dữ liệu. |
| Ngày trống hiển thị gì? Có dữ liệu để thử hai trường hợp không? | In `- Không có việc nào`. Dùng ngày 10/12/2026 để xem hai việc còn mở và ngày 11/12/2026 để xem trường hợp trống. |
| Bảng tính đang đọc phần nào? | Giữ nguyên vị trí và nội dung các dòng `Tổng số việc`, `Đã xong`, `Quá hạn` trong báo cáo tuần. |

Đã dựng repo bằng `node tao_repo.js`. Trước khi giao, `npm test` cho 4 test qua và 0 test lỗi. Đầu ra của `node src/app.js 2026-12-11` khớp với bản lưu gốc, gồm ba dòng `Tổng số việc: 7`, `Đã xong: 1`, `Quá hạn: 4`.

## Yêu cầu

Mục tiêu:
Thêm báo cáo những việc còn mở đến hạn đúng ngày người dùng chọn để cả nhóm biết cần xử lý việc gì trong ngày.

Bối cảnh:
Todo chạy bằng Node.js. `src/app.js` nhận ngày ở đối số thứ nhất và tên ở đối số thứ hai. Ngày 10/12/2026 có hai việc còn mở đến hạn, một việc của Nam và một việc chưa giao. Ngày 11/12/2026 không có việc đến hạn. Mở và làm việc trong repo `todo-s2`.

Ràng buộc:
Chỉ thêm chế độ chủ động chọn bằng lệnh `node src/app.js YYYY-MM-DD --today`. Dùng ngày địa phương và định dạng báo cáo sẵn có. Giữ nguyên thứ tự dữ liệu, dữ liệu mẫu, tệp test cũ, lệnh chạy test và đầu ra của các lệnh cũ. Ba dòng bảng tính đọc phải giữ nguyên vị trí và nội dung trong báo cáo tuần. Có thể tạo tệp test mới. Dừng sau khi báo kết quả để người giao tự kiểm và commit.

Tiêu chí hoàn thành:
- Ngày 10/12/2026 in tiêu đề `Việc đến hạn ngày 10/12/2026`, rồi đúng hai dòng `- Sửa lỗi đăng nhập · Nam · 10/12` và `- Cập nhật thư viện · Chưa giao · 10/12`, theo thứ tự đó. Chỉ lấy việc chưa xong có ngày hạn đúng bằng ngày đã nhập.
- Ngày 11/12/2026 in tiêu đề tương ứng và dòng `- Không có việc nào`. Việc đã xong dù đến hạn đúng ngày cũng bị loại.
- Các lệnh cũ cho báo cáo chung, báo cáo riêng và tên không có trong nhóm cho kết quả giống bản lưu và bản gốc. `npm test` chạy hết các test cũ và test mới.

Bước 1 (duy nhất): Thêm báo cáo, nối vào CLI, thêm test mới cho ngày có việc và ngày trống hoặc chỉ có việc đã xong. Báo những tệp đã đổi, lệnh đã chạy và kết quả quan sát được.

## Bước 1

**Lời báo của agent Codex.** Agent báo đã sửa `src/app.js` để nhận `--today` sau ngày, thêm `dueTodayReport` trong `src/report.js` và thêm ba ca kiểm trong `test/today.test.js`. Agent báo 7 test qua, 0 test lỗi, diff sạch lỗi khoảng trắng và các tệp test cũ giữ nguyên. Chạy thử theo báo cáo của agent cho hai việc ngày 10/12, thông báo trống ngày 11/12 và 07/12, cùng đầu ra cũ cho báo cáo chung, Nam và tên Linh. Agent dừng trước khi commit.

**Bằng chứng tự kiểm.** Người giao chạy lại các lệnh tại gốc repo `todo-s2` và đối chiếu với commit gốc `73f5642`.

| Nguồn | Lệnh | Kết quả thật | Quyết định |
|---|---|---|---|
| Test | `npm.cmd test` | `# tests 7`, `# pass 7`, `# fail 0`. Bốn test cũ và ba test mới đều qua. | Đạt |
| Diff | `git diff --check HEAD` | Mã thoát 0, không có cảnh báo khoảng trắng. | Đạt |
| Diff | `git diff HEAD -- src/app.js src/report.js` và `git diff --no-index -- /dev/null test/today.test.js` | CLI thêm nhánh cho `--today`. Hàm báo cáo lọc theo `!t.done` và `t.due === today` rồi tái sử dụng định dạng dòng cũ. Tệp test mới có ba ca CLI. | Đạt |
| Diff | `git diff --exit-code HEAD -- test/filters.test.js test/report.test.js src/tasks.js src/filters.js src/team.js package.json .gitignore` | Mã thoát 0, không có diff. Hai tệp test cũ, dữ liệu và lệnh test giữ nguyên. | Đạt |
| Chạy ứng dụng | `node src/app.js 2026-12-10 --today` | Tiêu đề `Việc đến hạn ngày 10/12/2026`, rồi `- Sửa lỗi đăng nhập · Nam · 10/12` và `- Cập nhật thư viện · Chưa giao · 10/12`. | Đạt |
| Chạy ứng dụng | `node src/app.js 2026-12-11 --today` và `node src/app.js 2026-12-07 --today` | Cả hai in tiêu đề đúng ngày và `- Không có việc nào`. Ngày 07/12 có việc T4 đã xong và việc đó bị loại. | Đạt |
| Chạy ứng dụng | `node src/app.js` và `node src/app.js 2026-12-11` | Cả hai đầu ra khớp khi chạy cùng lệnh từ mã gốc. Với ngày 11/12, đầu ra khớp báo cáo trong `ban_luu.txt`. Dòng 2–4 lần lượt là `Tổng số việc: 7`, `Đã xong: 1`, `Quá hạn: 4`. | Đạt |
| Chạy ứng dụng | `node src/app.js 2026-12-11 Nam`, `node src/app.js 2026-12-11 Bình`, `node src/app.js 2026-12-11 Linh`, `node src/app.js 2026-12-14 Bình` | Cả bốn đầu ra khớp toàn bộ với cùng lệnh chạy trên mã gốc. Trong đó Nam có hai việc quá hạn và tên Linh vẫn nhận thông báo không có trong nhóm. | Đạt |

**Quyết định.** Duyệt bước 1 sau khi cả ba nguồn bằng chứng đều đạt. Kết quả đủ để commit và không cần gửi lượt sửa.

## Sau khi duyệt

Người giao tự commit mã, test mới, bản lưu và nhật ký lên nhánh `main`. Bản lưu chứa cả đầu ra gốc lẫn yêu cầu đã giao để có thể xem trên GitHub.

Số lượt gửi cho agent: 1
