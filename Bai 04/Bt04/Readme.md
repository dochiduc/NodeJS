# Báo cáo Bài Thực Hành (Bài 4 - Express): Tính Điểm Trung Bình & Xếp Loại Học Tập với Pug

Tài liệu mô tả các lệnh thực hiện trên máy cá nhân (`localhost`), hình ảnh minh họa từng bước, kết quả kiểm thử cuối cùng, cách triển khai lên dịch vụ hosting miễn phí và quá trình cập nhật ứng dụng thông qua mã nguồn GitHub.

---

## Phần 1: Thực hiện và kiểm tra trên máy cá nhân (`localhost`)

### 1. Các lệnh khởi tạo dự án và cài đặt Express + Pug
Mở Terminal tại thư mục dự án cá nhân của bạn (thay `C:\CD-CNTT18A\MyNodeJS\Bai 04\Bt04` bằng đường dẫn thực tế trên máy) và chạy:

```bash
cd "EXPRESS/bai04"
npm init -y
npm install express pug
```

### 2. Lệnh khởi chạy server
Sau khi tạo đầy đủ app.js, views/index.pug và views/error.pug (hỗ trợ nhập họ tên, điểm thường xuyên 20%, giữa kỳ 30%, cuối kỳ 50% qua phương thức POST, kiểm tra dữ liệu đầu vào, xếp loại học tập và Middleware xử lý lỗi), chạy lệnh:

`node app.js`

### 3. Kết quả cuối cùng trên trình duyệt (http://localhost:3000)
Biểu mẫu nhập liệu (/): Cho phép nhập họ tên cùng điểm thường xuyên, giữa kỳ và cuối kỳ.

Tính điểm & xếp loại (POST /calculate): Tính điểm trung bình theo trọng số 20% - 30% - 50%, hiển thị điểm trung bình và xếp loại học tập tương ứng.

Kiểm tra dữ liệu & xử lý lỗi: Báo lỗi rõ ràng khi nhập thiếu hoặc sai khoảng điểm (0 – 10), đồng thời xử lý các đường dẫn không tồn tại qua Middleware lỗi.

Hình minh họa kết quả cuối cùng trên trình duyệt (localhost:3000):
<img width="1117" height="561" alt="image" src="https://github.com/user-attachments/assets/42235875-3f45-40c5-aa85-eab39e43501f" />

## Phần 2: Triển khai lên Free Host và đường link ứng dụng

### 1. Cách triển khai trên Free Host (Render) và cập nhật qua GitHub
* Đẩy toàn bộ mã nguồn (app.js, package.json, views/index.pug, views/error.pug, README.md) lên repository GitHub.
* Đăng nhập Render, chọn New + → Web Service và kết nối tới repository GitHub chứa bài làm.
* Cấu hình thông số triển khai:
* Root Directory: Bai 04/Bt04 (hoặc để trống nếu chạy từ gốc repo)
* Build Command: npm install
* Start Command: node app.js (hoặc đường dẫn tương ứng tới app.js)
* Instance Type: Free
* Nhấn Create Web Service, chờ trạng thái chuyển sang Live.

###2. Đường link ứng dụng đã triển khai thành công

Link ứng dụng đã triển khai: https://bai04-bt04-express.onrender.com/

Hình minh họa ứng dụng hoạt động thành công qua đường link đã triển khai:
<img width="1063" height="547" alt="image" src="https://github.com/user-attachments/assets/0f72768c-c07b-46ae-a31a-3ecd8884dace" />
