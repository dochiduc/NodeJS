# Bài 5: Xây dựng RESTful API Quản lý công việc hằng ngày (`QuanlyCV`)

Ứng dụng web hướng máy chủ xây dựng bằng **Node.js**, **Express** và **MongoDB**, tổ chức theo kiến trúc phân tách rõ ràng `models`, `controllers`, `routes`, trao đổi dữ liệu dạng **JSON** và sử dụng các mã trạng thái HTTP (`200`, `201`, `400`, `404`, `500`).

- **Repository GitHub:** `NodeJS` -> `Bai05` -> `QuanlyCV`
- **Link ứng dụng đã triển khai (Render):** https://bai05-bt-quanlycv.onrender.com/

---

## Cấu trúc thư mục dự án

```text
QuanlyCV/
├── controllers/
│   └── taskController.js
├── models/
│   ├── dbConnection.js
│   └── Task.js
├── routes/
│   └── taskRoutes.js
├── .env
├── .gitignore
├── app.js
├── package.json
└── README.md
```

---

## Danh sách các API Endpoints

| Phương thức | Endpoint | Mô tả chức năng | Mã trạng thái |
|---|---|---|---|
| `GET` | `/api/tasks` | Lấy toàn bộ danh sách công việc | `200`, `500` |
| `GET` | `/api/tasks/:id` | Xem chi tiết một công việc theo ID | `200`, `400`, `404`, `500` |
| `POST` | `/api/tasks` | Thêm công việc mới (`title`, `description`, `dueDate`, `priority`, `status`) | `201`, `400`, `500` |
| `PUT` | `/api/tasks/:id` | Cập nhật thông tin công việc theo ID | `200`, `400`, `404`, `500` |
| `DELETE` | `/api/tasks/:id` | Xóa công việc theo ID | `200`, `400`, `404`, `500` |
| `GET` | `/api/tasks?status=completed` | Lọc danh sách công việc đã hoàn thành | `200`, `400`, `500` |
| `GET` | `/api/tasks?priority=high` | Lọc danh sách công việc có mức độ ưu tiên cao | `200`, `400`, `500` |

---

## PHẦN 1: Các lệnh thực hiện, quá trình kiểm thử và kết quả trên máy cá nhân (`localhost`)

### Bước 1: Khởi tạo dự án và cài đặt thư viện
Mở Terminal tại thư mục dự án và chạy các lệnh sau:

```bash
mkdir -p NodeJS/Bai05/QuanlyCV
cd NodeJS/Bai05/QuanlyCV
npm init -y
npm install express mongodb cors dotenv
```

---

### Bước 2: Cấu hình biến môi trường `.env` và khởi chạy server local
Tạo file `.env` trong thư mục `QuanlyCV` với nội dung:

```env
PORT=3000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority
DB_NAME=quanlycv_db
```
*(Khi chạy local với MongoDB local đang bật, có thể đặt `MONGODB_URI=mongodb://127.0.0.1:27017` và bật dịch vụ bằng lệnh `net start MongoDB` nếu cần).*

Khởi chạy ứng dụng trên máy cá nhân:

```bash
node app.js
```

Truy cập `http://localhost:3000` trên trình duyệt để kiểm tra server hoạt động.

> **Ảnh minh họa kết quả truy cập `http://localhost:3000` trên máy cá nhân:**
<img width="556" height="343" alt="image" src="https://github.com/user-attachments/assets/92248a42-700b-4456-bc39-558e4f97c9cc" />

---

### Bước 3: Kiểm tra và quản lý dữ liệu trên MongoDB Compass
1. Mở **MongoDB Compass**, kết nối tới cluster/database (`quanlycv_db`), chọn collection `tasks`.
2. Thêm, chỉnh sửa, lọc hoặc xóa document trực tiếp để đối chiếu dữ liệu với API.

> **Ảnh minh họa dữ liệu trong MongoDB Compass (`quanlycv_db.tasks`):**
<img width="1600" height="668" alt="image" src="https://github.com/user-attachments/assets/519a8f5f-db93-4230-b151-69e01b2003e1" />

---

### Bước 4: Kiểm thử toàn bộ API bằng Postman (bao gồm dữ liệu hợp lệ và không hợp lệ)

#### 4.1. Thêm công việc mới — `POST http://localhost:3000/api/tasks` (`201 Created`)
Body JSON mẫu:
```json
{
  "title": "Làm bài tập NodeJS Bài 5",
  "description": "Xây dựng RESTful API quản lý công việc với MongoDB",
  "dueDate": "2026-12-15",
  "priority": "high",
  "status": "in-progress"
}
```

> **Ảnh minh họa `POST /api/tasks` hợp lệ (`201 Created`):**
<img width="678" height="708" alt="image" src="https://github.com/user-attachments/assets/4fd58ba4-192d-4fd5-bcb4-5efaaeff5253" />

#### 4.2. Kiểm thử dữ liệu không hợp lệ — `POST http://localhost:3000/api/tasks` (`400 Bad Request`)
Body JSON lỗi mẫu (thiếu/rỗng `title`, `priority` và `status` sai giá trị, `dueDate` sai định dạng):
```json
{
  "title": "",
  "priority": "urgent",
  "status": "done",
  "dueDate": "ngay-khong-hop-le"
}
```

> **Ảnh minh họa `POST /api/tasks` dữ liệu không hợp lệ (`400 Bad Request`):**
<img width="664" height="623" alt="image" src="https://github.com/user-attachments/assets/3473f256-89ff-4c9c-8298-72d28db8fb41" />

#### 4.3. Lấy danh sách công việc — `GET http://localhost:3000/api/tasks` (`200 OK`)

> **Ảnh minh họa `GET /api/tasks` (`200 OK`):**
<img width="647" height="734" alt="image" src="https://github.com/user-attachments/assets/3e540651-82d0-4b93-a1c9-192f60e5d945" />

#### 4.4. Xem chi tiết công việc theo ID — `GET http://localhost:3000/api/tasks/:id` (`200` / `400` / `404`)
- ID hợp lệ tồn tại trong DB -> `200 OK`
- ID sai định dạng ObjectId (ví dụ `/api/tasks/123abc`) -> `400 Bad Request`
- ID đúng định dạng ObjectId nhưng không tồn tại trong DB -> `404 Not Found`

> **Ảnh minh họa `GET /api/tasks/:id` (trường hợp lỗi `400` / `404` hoặc chi tiết `200`):**
<img width="567" height="580" alt="image" src="https://github.com/user-attachments/assets/82c746b7-8374-4ad0-90bd-f791862816fb" />

#### 4.5. Cập nhật công việc — `PUT http://localhost:3000/api/tasks/:id` (`200 OK`)
Body JSON cập nhật mẫu:
```json
{
  "status": "completed",
  "priority": "medium"
}
```

> **Ảnh minh họa `PUT /api/tasks/:id` (`200 OK`):**
<img width="632" height="693" alt="image" src="https://github.com/user-attachments/assets/26ba8a57-5222-46cc-a382-432fa3820d05" />

#### 4.6. Lọc công việc theo trạng thái hoàn thành — `GET http://localhost:3000/api/tasks?status=completed` (`200 OK`)

> **Ảnh minh họa lọc `status=completed` (`200 OK`):**
<img width="607" height="580" alt="image" src="https://github.com/user-attachments/assets/0aab7f6a-3499-44c1-9141-a5b9d875dfc7" />

#### 4.7. Lọc công việc theo mức độ ưu tiên cao — `GET http://localhost:3000/api/tasks?priority=high` (`200 OK`)

> **Ảnh minh họa lọc `priority=high` (`200 OK`):**
<img width="672" height="725" alt="image" src="https://github.com/user-attachments/assets/53b88ce0-21ac-4e39-97aa-7a51e7f9dd03" />

#### 4.8. Xóa công việc — `DELETE http://localhost:3000/api/tasks/:id` (`200 OK` / `404 Not Found`)

> **Ảnh minh họa `DELETE /api/tasks/:id` (`200 OK`):**
<img width="617" height="569" alt="image" src="https://github.com/user-attachments/assets/d1552be3-823f-4726-8c89-281921dca9fc" />

---

## PHẦN 2: Cách triển khai trên Free Host (Render + MongoDB Atlas) và link ứng dụng

### 1. Các bước triển khai
1. **Thiết lập cơ sở dữ liệu trên MongoDB Atlas:**
   - Tạo Cluster miễn phí trên MongoDB Atlas.
   - Tạo Database User trong **Database Access** và cấp quyền đọc/ghi.
   - Trong **Network Access**, cho phép truy cập từ `0.0.0.0/0` để máy chủ Render kết nối được.
   - Lấy chuỗi kết nối `MONGODB_URI` (thay đúng mật khẩu của database user).
2. **Đẩy mã nguồn lên GitHub:**
   - Đưa code vào repository `NodeJS` theo đường dẫn `Bai05/QuanlyCV` (đảm bảo `.gitignore` loại trừ `node_modules/` và `.env`).
3. **Tạo và cấu hình Web Service trên Render:**
   - Tạo **Web Service** mới trên Render kết nối với repository `NodeJS`.
   - Cấu hình:
     - **Root Directory:** `Bai05/QuanlyCV`
     - **Build Command:** `npm install`
     - **Start Command:** `npm start` (hoặc `node app.js`)
   - Thêm biến môi trường trong mục **Environment**:
     - `MONGODB_URI`: `<Chuỗi kết nối MongoDB Atlas>`
     - `DB_NAME`: `quanlycv_db`
   - Lưu cấu hình, theo dõi **Logs** build/deploy cho tới khi trạng thái chuyển sang **Live**.

> **Ảnh minh họa ứng dụng chạy thành công trên Render:**
<img width="534" height="346" alt="image" src="https://github.com/user-attachments/assets/58aa9ec6-fda4-4350-9a1e-47f1c24fa7f9" />


### 2. Đường link ứng dụng đã triển khai thành công
- **Trang chủ API (Render):** [https://bai05-bt-quanlycv.onrender.com](https://bai05-bt-quanlycv.onrender.com)
- **Endpoint danh sách công việc:** [https://bai05-bt-quanlycv.onrender.com/api/tasks](https://bai05-bt-quanlycv.onrender.com/api/tasks)
