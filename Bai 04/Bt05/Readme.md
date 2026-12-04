# Báo cáo Bài Thực Hành (Bài 4 - Express): Hệ Thống Quản Lý Sách Theo Mô Hình MVC

Tài liệu mô tả các lệnh thực hiện trên máy cá nhân (`localhost`), hình ảnh minh họa từng bước, kết quả kiểm thử cuối cùng, phản hồi kiểm thử từ bạn học cùng các cải tiến đã thực hiện, và cách triển khai lên dịch vụ hosting miễn phí kèm đường link ứng dụng.

---

## Phần 1: Thực hiện và kiểm tra trên máy cá nhân (`localhost`)

### 1. Các lệnh khởi tạo dự án và cài đặt Express + Pug
Mở Terminal tại thư mục dự án cá nhân của bạn (thay `C:\CD-CNTT18A\MyNodeJS\` bằng đường dẫn thực tế trên máy) và chạy:

```bash
cd "EXPRESS/bai04"
npm install express ejs
```

### 2. Lệnh khởi chạy server
Sau khi hoàn thiện cấu trúc thư mục gồm models/bookModel.js, controllers/bookController.js, routes/bookRoutes.js, views/*.ejs (với dữ liệu ít nhất 10 quyển sách gồm mã, tên, tác giả, thể loại, năm xuất bản, số lượng; đầy đủ chức năng xem danh sách, xem chi tiết, thêm, sửa, xóa, tìm kiếm; kiểm tra dữ liệu hợp lệ; Middleware ghi nhật ký và xử lý lỗi), chạy lệnh:

`node app.js`

### 3. Kết quả cuối cùng trên trình duyệt (http://localhost:3000)
* Danh sách & Tìm kiếm (/books, /books?q=...): Hiển thị danh sách sách đầy đủ mã, tên, tác giả, thể loại, năm xuất bản, số lượng và hỗ trợ tìm kiếm nhanh.

* Chi tiết sách (/books/:code): Hiển thị đầy đủ thông tin chi tiết của một quyển sách.

* Thêm / Sửa / Xóa (/books/new, /books/:code/edit, /books/:code/delete): Hỗ trợ thao tác CRUD đầy đủ, kiểm tra tính hợp lệ của dữ liệu đầu vào và chuyển hướng/render giao diện lỗi qua Middleware khi dữ liệu sai hoặc không tìm thấy bản ghi.

Hình minh họa kết quả cuối cùng trên trình duyệt (localhost:3000/books):
<img width="1600" height="814" alt="image" src="https://github.com/user-attachments/assets/ad0ff205-f44a-439c-a348-a8f7c9bff774" />

### 4. Phản hồi kiểm thử từ bạn học và cải tiến sản phẩm
* Bạn học 1: Kiểm thử thêm mới và nhập trùng mã / số lượng âm → đã chuẩn hóa chữ in hoa cho mã sách và hiển thị danh sách lỗi rõ ràng ngay trên biểu mẫu.

* Bạn học 2: Kiểm thử tìm kiếm và xem chi tiết sách → đã mở rộng tìm kiếm theo cả mã, tên sách, tác giả và thể loại.

* Bạn học 3: Kiểm thử xóa sách và truy cập mã sách không tồn tại → đã thêm hộp thoại xác nhận trước khi xóa và trang lỗi tập trung qua Middleware xử lý lỗi.

## Phần 2: Triển khai lên Free Host và đường link ứng dụng

### 1. Cách triển khai trên Free Host (Render)
Đẩy toàn bộ mã nguồn theo cấu trúc MVC (app.js, models/, controllers/, routes/, views/, package.json, README.md) lên repository GitHub.

Đăng nhập Render, chọn New + → Web Service và kết nối tới repository GitHub chứa bài làm.

Cấu hình thông số triển khai:

Root Directory: Bai 04/Bt05 (hoặc để trống nếu chạy từ gốc repo)

Build Command: npm install

Start Command: node app.js (hoặc đường dẫn tương ứng tới app.js)

Instance Type: Free

Nhấn Create Web Service, chờ trạng thái chuyển sang Live, sau đó chia sẻ đường link cho bạn học kiểm thử và quan sát log truy cập trên Render.

Hình minh họa quá trình triển khai và trạng thái Live trên Free Host:

### 2. Đường link ứng dụng đã triển khai thành công

Link ứng dụng đã triển khai: https://bai04-bt05-express.onrender.com/books

Hình minh họa ứng dụng hoạt động thành công qua đường link đã triển khai:
<img width="1249" height="821" alt="image" src="https://github.com/user-attachments/assets/bbe86094-7b46-4c78-bcac-44a1ac11e59d" />
