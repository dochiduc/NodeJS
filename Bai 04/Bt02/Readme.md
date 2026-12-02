# Báo cáo Bài Thực Hành (Bài 4 - Express): Quản Lý Danh Mục Sản Phẩm (`bai02.js`)

Tài liệu mô tả quá trình thực hiện bài tập xây dựng ứng dụng quản lý sản phẩm bằng Node.js và Express Framework trên máy cá nhân (`localhost`), hình ảnh minh họa từng bước, kết quả kiểm thử cuối cùng và cách triển khai lên dịch vụ hosting miễn phí.

---

## Phần 1: Thực hiện và kiểm tra trên máy cá nhân (`localhost`)

### 1. Các lệnh khởi tạo dự án và cài đặt Express
Mở Terminal tại thư mục dự án cá nhân của bạn (thay `C:\CD-CNTT18A\MyNodeJS` bằng đường dẫn thực tế trên máy) và chạy lần lượt các lệnh:

```bash
cd "C:\CD-CNTT18A\MyNodeJS\EXPRESS"
npm init -y
npm install express
```

Hình minh họa khởi tạo dự án và cài đặt express trên Terminal:

### 2. Lệnh khởi chạy server
Sau khi lưu mã nguồn bai02.js (mảng ít nhất 10 sản phẩm gồm mã, tên, giá, danh mục cùng các route /products, /products/:id, /search?name=..., /filter?maxPrice=... và xử lý không tìm thấy), chạy lệnh:
```
C:\CD-CNTT18A\MyNodeJS\EXPRESS node bai02.js
```

Hình minh họa chạy lệnh node bai02.js trên Terminal:

### 3. Kết quả cuối cùng trên trình duyệt (http://localhost:3000)
/products: Hiển thị danh sách sản phẩm đầy đủ mã, tên, danh mục và giá, kèm ô tìm kiếm theo tên và lọc theo giá tối đa.

/products/:id (ví dụ /products/SP01): Hiển thị chi tiết sản phẩm tương ứng; trả về thông báo không tìm thấy nếu mã không tồn tại.

/search?name=... (ví dụ /search?name=chuột): Lọc và hiển thị các sản phẩm khớp từ khóa theo tên; thông báo nếu không có kết quả.

/filter?maxPrice=... (ví dụ /filter?maxPrice=1000000): Lọc và hiển thị các sản phẩm có giá nhỏ hơn hoặc bằng mức giá tối đa; thông báo nếu không có sản phẩm phù hợp.

## Phần 2: Triển khai lên Free Host và đường link ứng dụng

### 1. Cách triển khai trên Free Host (Render)
Đẩy mã nguồn (bai02.js, package.json) lên repository GitHub.

Đăng nhập Render, chọn New + → Web Service và kết nối tới repository GitHub chứa mã nguồn.

Cấu hình thông số triển khai:

Root Directory: Bai 04/Bt02 (hoặc để trống nếu chạy từ gốc repo)

Build Command: npm install

Start Command: node bai02.js (hoặc node "Bai 04/Bt02/bai02.js" nếu không đặt Root Directory)

Instance Type: Free

Nhấn Create Web Service, chờ trạng thái chuyển sang Live và kiểm tra các đường dẫn /products, /products/SP01, /search?name=..., /filter?maxPrice=... trực tiếp trên web.

Hình minh họa quá trình triển khai và trạng thái Live trên Free Host:

### 2. Đường link ứng dụng đã triển khai thành công
Link ứng dụng đã triển khai: https://bai04-bt02-express.onrender.com/products

Hình minh họa ứng dụng chạy thành công qua đường link đã triển khai:

<img width="1595" height="822" alt="image" src="https://github.com/user-attachments/assets/00af6e2b-ac97-4419-b7ce-9a7493a0f1a4" />
