const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Mã truy cập giả lập cho trang /admin (có thể đổi qua biến môi trường ADMIN_TOKEN)
const ACCESS_TOKEN = process.env.ADMIN_TOKEN || 'EXPRESS2026';

// Biến đếm tổng số yêu cầu gửi đến máy chủ và thời điểm khởi động
let totalRequests = 0;
const startedAt = new Date().toISOString();

// Dữ liệu tin tức mẫu cho trang /news
const newsList = [
  {
    id: 1,
    title: 'Ra mắt bản cập nhật Express Middleware',
    date: '04/12/2026',
    summary: 'Tìm hiểu cách kết hợp logging middleware, bộ đếm request và kiểm soát truy cập theo mã.'
  },
  {
    id: 2,
    title: 'Theo dõi Server Logs trực tiếp trên Render',
    date: '03/12/2026',
    summary: 'Quan sát luồng request HTTP 200, 403 và 404 theo thời gian thực khi người dùng truy cập.'
  },
  {
    id: 3,
    title: 'Tổ chức cấu trúc thư mục bài tập Node.js gọn gàng',
    date: '02/12/2026',
    summary: 'Quản lý mã nguồn và tài liệu README rõ ràng để tiện kiểm thử và triển khai.'
  }
];

// Middleware 1: Đếm số lượng yêu cầu gửi đến máy chủ
app.use((req, res, next) => {
  totalRequests += 1;
  req.requestNumber = totalRequests;
  next();
});

// Middleware 2: Ghi nhật ký (thời gian, phương thức HTTP, đường dẫn truy cập)
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  const logLine = `[${timestamp}] #${req.requestNumber} | ${req.method} | ${req.originalUrl}`;
  console.log(logLine);

  res.on('finish', () => {
    console.log(`[${new Date().toISOString()}] #${req.requestNumber} | ${req.method} ${req.originalUrl} -> HTTP ${res.statusCode}`);
  });

  next();
});

// Middleware kiểm soát truy cập trang /admin bằng mã truy cập giả lập (?token=... hoặc header x-access-token)
function requireAdminToken(req, res, next) {
  const tokenFromQuery = req.query.token;
  const tokenFromHeader = req.get('x-access-token');
  const providedToken = tokenFromQuery || tokenFromHeader;

  if (!providedToken || providedToken !== ACCESS_TOKEN) {
    return res.status(403).send(
      renderPage({
        statusCode: 403,
        title: '403 - Truy cập bị từ chối',
        heading: '403 - Truy cập bị từ chối (Forbidden)',
        subtitle: 'Khu vực /admin yêu cầu mã truy cập hợp lệ',
        activePath: '/admin',
        content: `
          <div class="alert alert-403">
            <strong>Từ chối truy cập (HTTP 403):</strong> Mã truy cập không hợp lệ hoặc bị thiếu.
            <br />Hãy thử thêm tham số <code>?token=${ACCESS_TOKEN}</code> vào đường dẫn <code>/admin</code>.
          </div>
          <div class="actions">
            <a href="/" class="btn btn-secondary">← Về trang chủ</a>
            <a href="/admin?token=${ACCESS_TOKEN}" class="btn btn-primary">Thử truy cập với mã mẫu</a>
          </div>
        `
      })
    );
  }

  next();
}

function renderPage({ statusCode = 200, title, heading, subtitle = '', activePath = '/', content }) {
  const navItems = [
    { href: '/', label: 'Trang chủ (/)', match: '/' },
    { href: '/news', label: 'Tin tức (/news)', match: '/news' },
    { href: '/stats', label: 'Thống kê (/stats)', match: '/stats' },
    { href: `/admin?token=${ACCESS_TOKEN}`, label: 'Quản trị (/admin)', match: '/admin' }
  ];

  const navHtml = navItems
    .map(
      (item) =>
        `<a href="${item.href}" class="nav-link ${activePath === item.match ? 'active' : ''}">${item.label}</a>`
    )
    .join('\n');

  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} | Express Server Monitor</title>
  <style>
    :root {
      --bg: #0c0e13;
      --surface: #141821;
      --surface-2: #1b202d;
      --border: #283044;
      --text: #f3f4f6;
      --muted: #9ca3af;
      --crimson: #e11d48;
      --crimson-hover: #be123c;
      --crimson-soft: rgba(225, 29, 72, 0.14);
      --ok-soft: rgba(16, 185, 129, 0.14);
      --ok-text: #34d399;
      --warn-soft: rgba(245, 158, 11, 0.14);
      --warn-text: #fbbf24;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.6;
      min-height: 100vh;
    }

    .container {
      max-width: 980px;
      margin: 0 auto;
      padding: 0 20px;
    }

    header {
      background: #10131b;
      border-bottom: 1px solid var(--border);
      padding: 16px 0;
    }

    .top-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 12px;
    }

    .brand {
      font-weight: 700;
      font-size: 1.15rem;
      color: #fff;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }

    .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--crimson);
      box-shadow: 0 0 10px var(--crimson);
    }

    .status-pill {
      font-family: Consolas, Monaco, monospace;
      font-size: 0.82rem;
      padding: 4px 10px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--surface-2);
      color: #e5e7eb;
    }

    nav {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .nav-link {
      text-decoration: none;
      color: var(--muted);
      background: var(--surface-2);
      border: 1px solid var(--border);
      padding: 6px 13px;
      border-radius: 8px;
      font-size: 0.88rem;
      transition: all 0.15s ease;
    }

    .nav-link:hover {
      color: #fff;
      border-color: #3d4863;
    }

    .nav-link.active {
      background: var(--crimson);
      border-color: var(--crimson);
      color: #fff;
      font-weight: 600;
    }

    main {
      margin: 26px auto 40px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 26px;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35);
    }

    .page-head {
      padding-bottom: 16px;
      margin-bottom: 20px;
      border-bottom: 1px solid var(--border);
    }

    h1 {
      font-size: 1.5rem;
      color: #fff;
    }

    .subtitle {
      color: var(--muted);
      font-size: 0.9rem;
      margin-top: 4px;
    }

    .grid-2 {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 14px;
      margin-top: 12px;
    }

    .card {
      background: var(--surface-2);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 16px;
    }

    .card h3 {
      font-size: 1rem;
      color: #fff;
      margin-bottom: 6px;
    }

    .card p {
      color: var(--muted);
      font-size: 0.9rem;
    }

    .stat-number {
      font-size: 2rem;
      font-weight: 800;
      color: #fda4af;
      margin: 6px 0;
    }

    .news-item {
      background: var(--surface-2);
      border: 1px solid var(--border);
      border-left: 4px solid var(--crimson);
      border-radius: 10px;
      padding: 16px;
      margin-bottom: 12px;
    }

    .news-meta {
      font-size: 0.8rem;
      color: var(--muted);
      margin-bottom: 4px;
    }

    .news-title {
      font-size: 1.08rem;
      color: #fff;
      margin-bottom: 6px;
    }

    .alert {
      padding: 16px;
      border-radius: 10px;
      font-size: 0.94rem;
    }

    .alert-403 {
      background: var(--crimson-soft);
      border: 1px solid rgba(225, 29, 72, 0.4);
      color: #fecdd3;
    }

    .alert-404 {
      background: var(--warn-soft);
      border: 1px solid rgba(245, 158, 11, 0.4);
      color: var(--warn-text);
    }

    .badge-ok {
      background: var(--ok-soft);
      color: var(--ok-text);
      padding: 3px 9px;
      border-radius: 999px;
      font-size: 0.8rem;
      font-weight: 600;
    }

    code {
      background: #0d1017;
      padding: 2px 6px;
      border-radius: 5px;
      color: #fda4af;
      font-family: Consolas, Monaco, monospace;
      font-size: 0.86rem;
    }

    .actions {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      margin-top: 18px;
    }

    .btn {
      display: inline-block;
      text-decoration: none;
      padding: 9px 15px;
      border-radius: 8px;
      font-size: 0.88rem;
      font-weight: 600;
    }

    .btn-primary {
      background: var(--crimson);
      color: #fff;
    }

    .btn-primary:hover {
      background: var(--crimson-hover);
    }

    .btn-secondary {
      background: var(--surface-2);
      color: var(--text);
      border: 1px solid var(--border);
    }
  </style>
</head>
<body>
  <header>
    <div class="container">
      <div class="top-bar">
        <a href="/" class="brand">
          <span class="dot"></span>
          <span>Express Middleware & Logs</span>
        </a>
        <span class="status-pill">HTTP ${statusCode} | Requests: ${totalRequests}</span>
      </div>
      <nav>${navHtml}</nav>
    </div>
  </header>

  <main class="container">
    <div class="page-head">
      <h1>${heading}</h1>
      ${subtitle ? `<p class="subtitle">${subtitle}</p>` : ''}
    </div>
    ${content}
  </main>
</body>
</html>`;
}

// Trang chủ / (HTTP 200)
app.get('/', (req, res) => {
  res.status(200).send(
    renderPage({
      statusCode: 200,
      title: 'Trang chủ',
      heading: 'Trang chủ ứng dụng Express',
      subtitle: 'Ghi nhật ký truy cập, đếm số lượng yêu cầu và phân quyền cơ bản',
      activePath: '/',
      content: `
        <div class="grid-2">
          <div class="card">
            <h3>Tin tức (/news)</h3>
            <p>Xem danh sách bản tin cập nhật với trạng thái <code>HTTP 200</code>.</p>
          </div>
          <div class="card">
            <h3>Thống kê (/stats)</h3>
            <p>Xem tổng số yêu cầu đã gửi tới máy chủ kể từ lúc khởi động.</p>
          </div>
          <div class="card">
            <h3>Quản trị (/admin)</h3>
            <p>Yêu cầu mã truy cập qua <code>?token=${ACCESS_TOKEN}</code>; sai hoặc thiếu sẽ trả về <code>HTTP 403</code>.</p>
          </div>
          <div class="card">
            <h3>Đường dẫn lạ</h3>
            <p>Mọi đường dẫn chưa định nghĩa sẽ trả về <code>HTTP 404</code> và được ghi vào Server Logs.</p>
          </div>
        </div>
      `
    })
  );
});

// Trang tin tức /news (HTTP 200)
app.get('/news', (req, res) => {
  const itemsHtml = newsList
    .map(
      (n) => `
      <article class="news-item">
        <div class="news-meta">Ngày đăng: ${n.date} • <span class="badge-ok">HTTP 200</span></div>
        <h2 class="news-title">${n.title}</h2>
        <p style="color:#d1d5db;font-size:0.92rem;">${n.summary}</p>
      </article>`
    )
    .join('\n');

  res.status(200).send(
    renderPage({
      statusCode: 200,
      title: 'Tin tức',
      heading: 'Danh sách tin tức (/news)',
      subtitle: `Tổng cộng ${newsList.length} bản tin`,
      activePath: '/news',
      content: itemsHtml
    })
  );
});

// Trang thống kê /stats (HTTP 200)
app.get('/stats', (req, res) => {
  res.status(200).send(
    renderPage({
      statusCode: 200,
      title: 'Thống kê yêu cầu',
      heading: 'Thống kê máy chủ (/stats)',
      subtitle: 'Dữ liệu đếm request trực tiếp trong bộ nhớ tiến trình',
      activePath: '/stats',
      content: `
        <div class="grid-2">
          <div class="card">
            <h3>Tổng số yêu cầu đã nhận</h3>
            <div class="stat-number">${totalRequests}</div>
            <p>Bao gồm cả yêu cầu hiện tại tới <code>/stats</code>.</p>
          </div>
          <div class="card">
            <h3>Thông tin phiên chạy</h3>
            <p style="margin-top:8px;">Khởi động lúc: <code>${startedAt}</code></p>
            <p style="margin-top:8px;">Trạng thái phản hồi: <span class="badge-ok">HTTP 200</span></p>
          </div>
        </div>
      `
    })
  );
});

// Trang quản trị /admin (HTTP 200 nếu đúng mã, HTTP 403 nếu sai/thiếu mã)
app.get('/admin', requireAdminToken, (req, res) => {
  res.status(200).send(
    renderPage({
      statusCode: 200,
      title: 'Trang quản trị',
      heading: 'Bảng điều khiển quản trị (/admin)',
      subtitle: 'Xác thực mã truy cập thành công',
      activePath: '/admin',
      content: `
        <div class="card">
          <h3>Xác thực thành công <span class="badge-ok">HTTP 200</span></h3>
          <p style="margin-top:8px;">Bạn đã truy cập khu vực quản trị bằng mã hợp lệ.</p>
          <p style="margin-top:8px;">Tổng số request hiện tại trên máy chủ: <strong>${totalRequests}</strong></p>
        </div>
        <div class="actions">
          <a href="/stats" class="btn btn-primary">Xem thống kê (/stats)</a>
          <a href="/" class="btn btn-secondary">Về trang chủ (/)</a>
        </div>
      `
    })
  );
});

// Xử lý đường dẫn không tồn tại (HTTP 404)
app.use((req, res) => {
  res.status(404).send(
    renderPage({
      statusCode: 404,
      title: '404 - Không tìm thấy trang',
      heading: '404 - Không tìm thấy trang (Not Found)',
      subtitle: `Đường dẫn ${req.originalUrl} không tồn tại`,
      activePath: '',
      content: `
        <div class="alert alert-404">
          <strong>Không tìm thấy tài nguyên (HTTP 404):</strong> Đường dẫn <code>${req.originalUrl}</code> chưa được khai báo trên máy chủ.
        </div>
        <div class="actions">
          <a href="/" class="btn btn-primary">← Quay về trang chủ</a>
        </div>
      `
    })
  );
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại cổng ${PORT} (http://localhost:${PORT})`);
});
