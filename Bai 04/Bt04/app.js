const path = require('path');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình template engine Pug
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Middleware đọc dữ liệu từ form POST
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Hàm xếp loại học tập theo điểm trung bình thang 10
function getClassification(avg) {
  if (avg >= 8.5) return 'Giỏi';
  if (avg >= 7.0) return 'Khá';
  if (avg >= 5.0) return 'Trung bình';
  return 'Yếu';
}

// Hàm kiểm tra tính hợp lệ của dữ liệu đầu vào
function validateGradeInput({ fullname, regular, midterm, final }) {
  const errors = [];
  const cleanName = (fullname || '').trim();

  if (!cleanName) {
    errors.push('Họ và tên không được để trống.');
  }

  const scores = [
    { label: 'Điểm thường xuyên', raw: regular },
    { label: 'Điểm giữa kỳ', raw: midterm },
    { label: 'Điểm cuối kỳ', raw: final }
  ];

  const parsed = {};
  const keys = ['regular', 'midterm', 'final'];

  scores.forEach((item, idx) => {
    const key = keys[idx];
    const strVal = item.raw === undefined || item.raw === null ? '' : String(item.raw).trim();
    const numVal = Number(strVal);

    if (strVal === '' || Number.isNaN(numVal) || !Number.isFinite(numVal)) {
      errors.push(`${item.label} phải là một giá trị số hợp lệ.`);
    } else if (numVal < 0 || numVal > 10) {
      errors.push(`${item.label} phải nằm trong khoảng từ 0 đến 10.`);
    } else {
      parsed[key] = numVal;
    }
  });

  return {
    errors,
    cleanName,
    parsed
  };
}

// Hiển thị biểu mẫu nhập điểm
app.get('/', (req, res) => {
  res.render('index', {
    formData: { fullname: '', regular: '', midterm: '', final: '' },
    errors: [],
    result: null
  });
});

// Tiếp nhận dữ liệu POST, kiểm tra hợp lệ, tính điểm và xếp loại
app.post('/calculate', (req, res) => {
  const { fullname, regular, midterm, final } = req.body;
  const { errors, cleanName, parsed } = validateGradeInput({
    fullname,
    regular,
    midterm,
    final
  });

  const formData = {
    fullname: fullname || '',
    regular: regular !== undefined ? String(regular) : '',
    midterm: midterm !== undefined ? String(midterm) : '',
    final: final !== undefined ? String(final) : ''
  };

  if (errors.length > 0) {
    return res.status(400).render('index', {
      formData,
      errors,
      result: null
    });
  }

  const rawAvg = parsed.regular * 0.2 + parsed.midterm * 0.3 + parsed.final * 0.5;
  const average = Number(rawAvg.toFixed(2));
  const classification = getClassification(average);

  res.render('index', {
    formData,
    errors: [],
    result: {
      fullname: cleanName,
      regular: parsed.regular,
      midterm: parsed.midterm,
      final: parsed.final,
      average: average.toFixed(2),
      classification
    }
  });
});

// Middleware xử lý route không tồn tại (404)
app.use((req, res, next) => {
  const err = new Error(`Không tìm thấy đường dẫn: ${req.originalUrl}`);
  err.statusCode = 404;
  next(err);
});

// Middleware xử lý lỗi tập trung (4 tham số: err, req, res, next)
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  console.error(`[ERROR ${statusCode}] ${err.message}`);
  res.status(statusCode).render('error', {
    statusCode,
    message: err.message || 'Đã xảy ra lỗi trong quá trình xử lý yêu cầu.'
  });
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
