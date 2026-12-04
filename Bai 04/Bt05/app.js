const path = require('path');
const express = require('express');
const bookRoutes = require('./routes/bookRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Middleware ghi nhật ký thời gian, phương thức HTTP và đường dẫn truy cập
app.use((req, res, next) => {
  const start = Date.now();
  const timestamp = new Date().toISOString();

  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`[${timestamp}] ${req.method} ${req.originalUrl} -> HTTP ${res.statusCode} (${duration}ms)`);
  });

  next();
});

app.use('/', bookRoutes);

// Middleware xử lý đường dẫn không tồn tại (404)
app.use((req, res, next) => {
  const err = new Error(`Không tìm thấy trang với đường dẫn: ${req.originalUrl}`);
  err.statusCode = 404;
  next(err);
});

// Middleware xử lý lỗi tập trung
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  console.error(`[ERROR ${statusCode}] ${err.message}`);
  res.status(statusCode).render('error', {
    statusCode,
    message: err.message || 'Đã xảy ra lỗi hệ thống.'
  });
});

app.listen(PORT, () => {
  console.log(`Server MVC đang chạy tại http://localhost:${PORT}/books`);
});
