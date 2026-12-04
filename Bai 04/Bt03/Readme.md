# Báo cáo Bài Thực Hành (Bài 4 - Express): Middleware, Phân Quyền & Server Logs (`bai03.js`)

Tài liệu mô tả các lệnh thực hiện trên máy cá nhân (`localhost`), hình ảnh minh họa từng bước, kết quả kiểm thử cuối cùng và cách triển khai lên dịch vụ hosting miễn phí kèm đường link ứng dụng.

---

## Phần 1: Thực hiện và kiểm tra trên máy cá nhân (`localhost`)

### 1. Các lệnh khởi tạo dự án và cài đặt Express
Mở Terminal tại thư mục dự án cá nhân (thay `C:\CD-CNTT18A\MyNodeJS\EXPRESS` bằng đường dẫn thực tế trên máy) và chạy:
```bash
cd "C:\CD-CNTT18A\MyNodeJS\EXPRESS
npm init -y
npm install express
```

### 2. Lệnh khởi chạy server
Sau khi lưu file bai03.js (gồm các route /, /news, /admin, /stats, Middleware ghi nhật ký thời gian + phương thức HTTP + đường dẫn, Middleware đếm số lượng yêu cầu, kiểm soát mã truy cập /admin, xử lý HTTP 200, 403, 404), chạy lệnh:
`C:\CD-CNTT18A\MyNodeJS\EXPRESS node bai03.js`

### 3. Kết quả cuối cùng trên trình duyệt (http://localhost:3000)
* /: Hiển thị trang chủ (HTTP 200) và thanh điều hướng.

* /news: Hiển thị danh sách bản tin (HTTP 200).

* /stats: Hiển thị tổng số lượng yêu cầu đã gửi tới máy chủ (HTTP 200).

* /admin:

-- Khi không có mã hoặc sai mã (ví dụ /admin hoặc /admin?token=sai): Trả về trang từ chối truy cập (HTTP 403).

-- Khi đúng mã (ví dụ /admin?token=EXPRESS2026): Truy cập thành công trang quản trị (HTTP 200).

-- Đường dẫn không tồn tại (ví dụ /khong-ton-tai): Trả về trạng thái HTTP 404 và ghi nhận log truy cập trên server.

* Hình minh họa kết quả cuối cùng trên trình duyệt (localhost:3000):

<img width="1600" height="823" alt="image" src="https://github.com/user-attachments/assets/dee27f4a-0ea4-4b4c-9373-fc07ba06235d" />

## Phần 2: Triển khai lên Free Host và đường link ứng dụng

### 1. Cách triển khai trên Free Host (Render)
Đẩy mã nguồn (bai03.js, package.json, README.md) lên repository GitHub.

Đăng nhập Render, chọn New + → Web Service và kết nối tới repository GitHub chứa dự án.

Cấu hình thông số triển khai:

Root Directory: Bai 04/Bt03 (hoặc để trống nếu chạy từ gốc repo)

Build Command: npm install

Start Command: node bai03.js (hoặc đường dẫn tương ứng tới bai03.js)

Instance Type: Free

Nhấn Create Web Service, chờ trạng thái chuyển sang Live, sau đó truy cập các route và mở tab Logs trên Render để quan sát nhật ký request (HTTP 200, 403, 404) theo thời gian thực.

Hình minh họa triển khai và quan sát Server Logs trên Free Host:

### 2. Đường link ứng dụng đã triển khai thành công

Link ứng dụng đã triển khai: https://bai04-bt03-express.onrender.com/

Hình minh họa ứng dụng chạy thành công qua đường link đã triển khai:
<img width="1178" height="578" alt="image" src="https://github.com/user-attachments/assets/af1e2a82-ff44-4286-9824-90d0bb2061ca" />
