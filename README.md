# Bé Phiêu Lưu – Học Vui Mỗi Ngày

Một trò chơi học tập chạy hoàn toàn trong trình duyệt, dành cho trẻ lớp 1. Không cần tài khoản, máy chủ ứng dụng hay dịch vụ trả phí.

## Khởi chạy

Trong thư mục dự án, chạy:

```bash
python -m http.server 8080
```

Mở http://localhost:8080. Khi đã tải trang qua máy chủ và có kết nối lần đầu, service worker lưu các tệp cần thiết để chơi ngoại tuyến. Dữ liệu tiến trình và cài đặt nằm trong LocalStorage của trình duyệt trên thiết bị; xóa dữ liệu trình duyệt sẽ xóa tiến trình. Âm thanh chỉ phát sau thao tác của người dùng. Giọng đọc cần có giọng tiếng Việt do hệ điều hành/trình duyệt cung cấp.

## Cách chơi

Chọn Tiếp tục phiêu lưu để đi theo bản đồ; hoàn thành 10 màn để mở vùng đất tiếp theo. Chọn Luyện tập để chơi tự do. Mỗi câu trả lời đúng được 1 sao và 5 xu; hoàn thành màn được thêm xu và kim cương. Nút gợi ý và giải thích hỗ trợ bé thử lại. Góc phụ huynh hiển thị thống kê và liên kết đến cài đặt.

## Kiểm thử

Chạy `node tests/test.mjs`. Xem TASKS.md để biết các phần còn thiếu so với yêu cầu đầy đủ. Emoji được trình duyệt/hệ điều hành vẽ và có thể khác nhau theo thiết bị.

## Nội dung mới

Trong Cài đặt, chọn **Số lớn nhất: 50** và **Độ khó: Tự chọn**, sau đó chọn **Siêu trí tuệ** để luyện phép cộng và trừ trong phạm vi 50 ngay. Ở chế độ tự động, độ khó tăng dần theo kết quả của bé. Trong Vương quốc Tiếng Việt có thêm bài phân biệt **ng/ngh** và điền từ vào câu. Bé có thể chạm đáp án hoặc kéo thả đáp án vào ô đích; nút đáp án cũng dùng được bằng bàn phím.

## Mê cung cửa thần

Chọn **Trò chơi → Mê cung cửa thần**. Chạm ô liền kề, dùng các nút hướng hoặc phím mũi tên để di chuyển. Mỗi cánh cửa yêu cầu giải một phép cộng hoặc trừ; số ban đầu và kết quả nằm trong phạm vi 10–50, còn số cộng hoặc trừ từ 1–9. Tiến trình trong mê cung được lưu trên thiết bị. Sau bốn cánh cửa, bé tìm đến hộp quà để nhận một biểu tượng lưu trong Kho báu và 10 xu.

## Bốn trò chơi số mới

Vào **Trò chơi** để chọn: **Xếp số thật tài** (tăng hoặc giảm trong phạm vi 1–50), **Bảng số bí mật** (tìm 10 số còn thiếu trên bảng 1–100), **Hộp số kỳ diệu** (chọn hoặc kéo cách đọc cho số 10–70) và **Nối bạn vật với số** (ghép bốn cặp số và cách đọc trong phạm vi 10–99). Với bảng số trên màn hình nhỏ, vuốt ngang để xem hết các cột. Các hình nhân vật đều là biểu tượng gốc hoặc emoji.

### Giới hạn phép cộng và phép trừ

Trong **Cài đặt**, chọn số lớn nhất, **Số bé nhất (cộng, trừ)** và **Số cộng hoặc trừ tối đa**. Số bé nhất áp dụng cho số đầu và kết quả; số được cộng hoặc trừ có thể nhỏ hơn số bé nhất. Ví dụ: đặt số bé nhất là 10, số lớn nhất là 50 và số cộng hoặc trừ tối đa là 5 thì 20 − 5 hợp lệ. Mức độ khó vẫn điều chỉnh phạm vi trong các giới hạn này. Các trò chơi số và mê cung dùng phạm vi riêng được ghi ở trên.

Mục đếm số lượng đã được gỡ khỏi phần luyện tập và thử thách tổng hợp. Rừng Táo Kỳ Diệu hiện sử dụng các bài phép cộng. Các hình minh họa đã được phóng lớn; trên màn hình nhỏ, có thể cuộn ngang bảng số hoặc mê cung để xem rõ hơn.
# be-phieu-luu
