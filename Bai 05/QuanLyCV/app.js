const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { connectDB } = require('./models/dbConnection');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Route kiểm tra trạng thái server
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API Quản lý công việc hằng ngày (QuanlyCV) đang hoạt động!',
    endpoints: {
      getAll: 'GET /api/tasks',
      getById: 'GET /api/tasks/:id',
      create: 'POST /api/tasks',
      update: 'PUT /api/tasks/:id',
      delete: 'DELETE /api/tasks/:id',
      filterStatus: 'GET /api/tasks?status=completed',
      filterPriority: 'GET /api/tasks?priority=high'
    }
  });
});

// Định tuyến chính cho API
app.use('/api', taskRoutes);

// Xử lý route không tồn tại (404)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Đường dẫn API không tồn tại.'
  });
});

// Middleware bắt lỗi JSON sai cú pháp hoặc lỗi server (400 / 500)
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'Dữ liệu JSON gửi lên sai cú pháp.'
    });
  }
  console.error('Lỗi hệ thống:', err);
  return res.status(500).json({
    success: false,
    message: 'Đã xảy ra lỗi phía máy chủ.'
  });
});

// Kết nối MongoDB và khởi động server
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server đang chạy tại: http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Không thể kết nối MongoDB:', err);
    process.exit(1);
  });
