const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const products = [
  { id: 'SP01', name: 'Bàn phím cơ Keychron K2', price: 1850000, category: 'Phụ kiện máy tính' },
  { id: 'SP02', name: 'Chuột không dây Logitech G304', price: 890000, category: 'Phụ kiện máy tính' },
  { id: 'SP03', name: 'Màn hình LG UltraGear 24 inch', price: 3450000, category: 'Màn hình' },
  { id: 'SP04', name: 'Tai nghe Sony WH-CH520', price: 1290000, category: 'Âm thanh' },
  { id: 'SP05', name: 'Ổ cứng SSD NVMe Kingston 1TB', price: 1950000, category: 'Lưu trữ' },
  { id: 'SP06', name: 'USB Flash SanDisk 128GB', price: 290000, category: 'Lưu trữ' },
  { id: 'SP07', name: 'Loa Bluetooth JBL Go 4', price: 1090000, category: 'Âm thanh' },
  { id: 'SP08', name: 'Giá đỡ laptop nhôm hợp kim', price: 320000, category: 'Phụ kiện máy tính' },
  { id: 'SP09', name: 'Webcam Full HD Logitech C270', price: 650000, category: 'Thiết bị văn phòng' },
  { id: 'SP10', name: 'Pin sạc dự phòng Anker 20000mAh', price: 790000, category: 'Phụ kiện di động' },
  { id: 'SP11', name: 'Bàn di chuột cỡ lớn 80x30cm', price: 150000, category: 'Phụ kiện máy tính' }
];

function formatVND(amount) {
  return new Intl.NumberFormat('vi-VN').format(amount) + ' đ';
}

function renderLayout({ title, heading, subtitle = '', activeNav = '/products', content }) {
  const navLinks = [
    { href: '/products', label: 'Tất cả sản phẩm', match: '/products' },
    { href: '/products/SP01', label: 'Chi tiết SP01', match: '/detail' },
    { href: '/search?name=chuột', label: 'Tìm "chuột"', match: '/search' },
    { href: '/filter?maxPrice=1000000', label: 'Giá ≤ 1.000.000đ', match: '/filter' }
  ];

  const navHtml = navLinks
    .map(
      (item) =>
        `<a href="${item.href}" class="nav-btn ${activeNav === item.match ? 'active' : ''}">${item.label}</a>`
    )
    .join('\n');

  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} | Product Catalog</title>
  <style>
    :root {
      --bg-page: #0d0f14;
      --bg-card: #151922;
      --bg-card-soft: #1b202c;
      --bg-input: #10141c;
      --border: #272e3f;
      --text-main: #f3f4f6;
      --text-muted: #9ca3af;
      --accent: #e11d48;
      --accent-hover: #be123c;
      --accent-soft: rgba(225, 29, 72, 0.14);
      --success-soft: rgba(16, 185, 129, 0.14);
      --success-text: #34d399;
      --warn-bg: rgba(245, 158, 11, 0.12);
      --warn-border: #f59e0b;
      --warn-text: #fbbf24;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      background: var(--bg-page);
      color: var(--text-main);
      line-height: 1.55;
      min-height: 100vh;
    }

    .container {
      max-width: 1040px;
      margin: 0 auto;
      padding: 0 20px;
    }

    header {
      background: #12151e;
      border-bottom: 1px solid var(--border);
      padding: 18px 0;
      position: sticky;
      top: 0;
      z-index: 10;
    }

    .header-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
      margin-bottom: 14px;
    }

    .brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-size: 1.2rem;
      font-weight: 700;
      color: #fff;
      text-decoration: none;
      letter-spacing: 0.2px;
    }

    .brand-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--accent);
      box-shadow: 0 0 10px var(--accent);
    }

    .env-tag {
      font-size: 0.78rem;
      color: var(--text-muted);
      background: var(--bg-card-soft);
      border: 1px solid var(--border);
      padding: 4px 10px;
      border-radius: 999px;
    }

    nav {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .nav-btn {
      text-decoration: none;
      color: var(--text-muted);
      background: var(--bg-card-soft);
      border: 1px solid var(--border);
      padding: 7px 14px;
      border-radius: 8px;
      font-size: 0.88rem;
      font-weight: 500;
      transition: all 0.18s ease;
    }

    .nav-btn:hover {
      color: #fff;
      border-color: #3f4a63;
      background: #222938;
    }

    .nav-btn.active {
      color: #fff;
      background: var(--accent);
      border-color: var(--accent);
    }

    main {
      margin: 28px auto 40px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 28px;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      flex-wrap: wrap;
      gap: 12px;
      padding-bottom: 18px;
      margin-bottom: 22px;
      border-bottom: 1px solid var(--border);
    }

    h1 {
      font-size: 1.55rem;
      font-weight: 700;
      color: #fff;
    }

    .subtitle {
      color: var(--text-muted);
      font-size: 0.92rem;
      margin-top: 4px;
    }

    .count-pill {
      background: var(--accent-soft);
      color: #fda4af;
      border: 1px solid rgba(225, 29, 72, 0.35);
      padding: 5px 12px;
      border-radius: 999px;
      font-size: 0.85rem;
      font-weight: 600;
    }

    .filter-panel {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 14px;
      background: var(--bg-card-soft);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 16px;
      margin-bottom: 22px;
    }

    .filter-form {
      display: flex;
      gap: 8px;
      align-items: center;
    }

    .filter-form input {
      flex: 1;
      min-width: 0;
      background: var(--bg-input);
      color: #fff;
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 9px 12px;
      font-size: 0.9rem;
      outline: none;
      transition: border-color 0.18s ease;
    }

    .filter-form input:focus {
      border-color: var(--accent);
    }

    .filter-form input::placeholder {
      color: #6b7280;
    }

    .btn {
      border: none;
      border-radius: 8px;
      padding: 9px 15px;
      font-size: 0.88rem;
      font-weight: 600;
      cursor: pointer;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      white-space: nowrap;
      transition: background 0.18s ease, transform 0.1s ease;
    }

    .btn:active {
      transform: scale(0.98);
    }

    .btn-primary {
      background: var(--accent);
      color: #fff;
    }

    .btn-primary:hover {
      background: var(--accent-hover);
    }

    .btn-ghost {
      background: transparent;
      color: var(--text-muted);
      border: 1px solid var(--border);
    }

    .btn-ghost:hover {
      color: #fff;
      background: var(--bg-card-soft);
    }

    .table-wrap {
      overflow-x: auto;
      border: 1px solid var(--border);
      border-radius: 10px;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
    }

    thead {
      background: var(--bg-card-soft);
    }

    th {
      padding: 13px 16px;
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      color: var(--text-muted);
      border-bottom: 1px solid var(--border);
    }

    td {
      padding: 13px 16px;
      border-bottom: 1px solid #1f2533;
      font-size: 0.93rem;
      vertical-align: middle;
    }

    tbody tr:last-child td {
      border-bottom: none;
    }

    tbody tr:hover {
      background: rgba(255, 255, 255, 0.025);
    }

    .code-badge {
      font-family: Consolas, Monaco, monospace;
      font-size: 0.84rem;
      font-weight: 700;
      color: #fda4af;
      background: var(--accent-soft);
      padding: 4px 8px;
      border-radius: 6px;
    }

    .product-name {
      color: #fff;
      font-weight: 600;
      text-decoration: none;
    }

    .product-name:hover {
      color: #fb7185;
      text-decoration: underline;
    }

    .cat-badge {
      display: inline-block;
      background: var(--success-soft);
      color: var(--success-text);
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 0.8rem;
      font-weight: 500;
    }

    .price-text {
      font-weight: 700;
      color: #fda4af;
      white-space: nowrap;
    }

    .detail-link {
      color: #93c5fd;
      text-decoration: none;
      font-size: 0.88rem;
      font-weight: 600;
      white-space: nowrap;
    }

    .detail-link:hover {
      color: #bfdbfe;
      text-decoration: underline;
    }

    .detail-card {
      background: var(--bg-card-soft);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 22px;
      display: grid;
      gap: 14px;
    }

    .detail-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
      padding-bottom: 10px;
      border-bottom: 1px solid var(--border);
    }

    .detail-row:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }

    .detail-label {
      color: var(--text-muted);
      font-size: 0.9rem;
    }

    .detail-value {
      font-weight: 600;
      color: #fff;
    }

    .alert-box {
      background: var(--warn-bg);
      border: 1px solid rgba(245, 158, 11, 0.35);
      border-left: 4px solid var(--warn-border);
      color: var(--warn-text);
      padding: 16px 18px;
      border-radius: 10px;
      font-size: 0.95rem;
    }

    .actions-bar {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      margin-top: 20px;
    }
  </style>
</head>
<body>
  <header>
    <div class="container">
      <div class="header-top">
        <a href="/products" class="brand">
          <span class="brand-dot"></span>
          <span>Express Product Catalog</span>
        </a>
        <span class="env-tag">Node.js + Express</span>
      </div>
      <nav>${navHtml}</nav>
    </div>
  </header>

  <main class="container">
    <div class="page-header">
      <div>
        <h1>${heading}</h1>
        ${subtitle ? `<p class="subtitle">${subtitle}</p>` : ''}
      </div>
    </div>
    ${content}
  </main>
</body>
</html>`;
}

function renderFilterPanel(keyword = '', maxPrice = '') {
  return `
    <div class="filter-panel">
      <form class="filter-form" action="/search" method="GET">
        <input
          type="text"
          name="name"
          value="${keyword}"
          placeholder="Tìm theo tên sản phẩm (vd: chuột, SSD)..."
        />
        <button type="submit" class="btn btn-primary">Tìm kiếm</button>
      </form>

      <form class="filter-form" action="/filter" method="GET">
        <input
          type="number"
          name="maxPrice"
          value="${maxPrice}"
          placeholder="Giá tối đa VNĐ (vd: 1000000)"
          min="0"
        />
        <button type="submit" class="btn btn-primary">Lọc giá</button>
      </form>
    </div>
  `;
}

function renderProductTable(items) {
  const rows = items
    .map(
      (p) => `
      <tr>
        <td><span class="code-badge">${p.id}</span></td>
        <td><a href="/products/${p.id}" class="product-name">${p.name}</a></td>
        <td><span class="cat-badge">${p.category}</span></td>
        <td class="price-text">${formatVND(p.price)}</td>
        <td><a href="/products/${p.id}" class="detail-link">Xem chi tiết →</a></td>
      </tr>`
    )
    .join('\n');

  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Mã SP</th>
            <th>Tên sản phẩm</th>
            <th>Danh mục</th>
            <th>Giá bán</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
        </tbody>
      </table>
    </div>
  `;
}

app.get('/', (req, res) => {
  res.redirect('/products');
});

app.get('/products', (req, res) => {
  res.send(
    renderLayout({
      title: 'Danh sách sản phẩm',
      heading: 'Danh sách sản phẩm',
      subtitle: `Đang hiển thị ${products.length} sản phẩm trong hệ thống`,
      activeNav: '/products',
      content: renderFilterPanel() + renderProductTable(products)
    })
  );
});

app.get('/products/:id', (req, res) => {
  const idParam = req.params.id.trim().toUpperCase();
  const product = products.find((item) => item.id.toUpperCase() === idParam);

  if (!product) {
    return res.status(404).send(
      renderLayout({
        title: 'Không tìm thấy sản phẩm',
        heading: 'Không tìm thấy sản phẩm',
        subtitle: `Mã tìm kiếm: ${req.params.id}`,
        activeNav: '/detail',
        content: `
          <div class="alert-box">
            Không tìm thấy sản phẩm nào có mã <strong>${req.params.id}</strong>.
          </div>
          <div class="actions-bar">
            <a href="/products" class="btn btn-primary">← Quay lại danh sách sản phẩm</a>
          </div>
        `
      })
    );
  }

  res.send(
    renderLayout({
      title: product.name,
      heading: product.name,
      subtitle: 'Thông tin chi tiết sản phẩm',
      activeNav: '/detail',
      content: `
        <div class="detail-card">
          <div class="detail-row">
            <span class="detail-label">Mã sản phẩm</span>
            <span class="detail-value"><span class="code-badge">${product.id}</span></span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Tên sản phẩm</span>
            <span class="detail-value">${product.name}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Danh mục</span>
            <span class="detail-value"><span class="cat-badge">${product.category}</span></span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Giá bán</span>
            <span class="detail-value price-text">${formatVND(product.price)}</span>
          </div>
        </div>
        <div class="actions-bar">
          <a href="/products" class="btn btn-primary">← Quay lại danh sách sản phẩm</a>
        </div>
      `
    })
  );
});

app.get('/search', (req, res) => {
  const keyword = (req.query.name || '').trim();

  if (!keyword) {
    return res.status(400).send(
      renderLayout({
        title: 'Thiếu từ khóa tìm kiếm',
        heading: 'Tìm kiếm sản phẩm theo tên',
        subtitle: 'Vui lòng nhập từ khóa trước khi tìm kiếm',
        activeNav: '/search',
        content: `
          ${renderFilterPanel('')}
          <div class="alert-box">
            Vui lòng nhập tham số <strong>name</strong>. Ví dụ: <code>/search?name=chuột</code>
          </div>
          <div class="actions-bar">
            <a href="/products" class="btn btn-ghost">← Xem toàn bộ sản phẩm</a>
          </div>
        `
      })
    );
  }

  const matched = products.filter((item) =>
    item.name.toLowerCase().includes(keyword.toLowerCase())
  );

  if (matched.length === 0) {
    return res.status(404).send(
      renderLayout({
        title: `Không tìm thấy "${keyword}"`,
        heading: `Kết quả tìm kiếm: "${keyword}"`,
        subtitle: '0 sản phẩm phù hợp',
        activeNav: '/search',
        content: `
          ${renderFilterPanel(keyword)}
          <div class="alert-box">
            Không tìm thấy sản phẩm nào có tên chứa từ khóa "<strong>${keyword}</strong>".
          </div>
          <div class="actions-bar">
            <a href="/products" class="btn btn-primary">← Quay lại danh sách sản phẩm</a>
          </div>
        `
      })
    );
  }

  res.send(
    renderLayout({
      title: `Tìm kiếm: ${keyword}`,
      heading: `Kết quả tìm kiếm: "${keyword}"`,
      subtitle: `Tìm thấy ${matched.length} sản phẩm phù hợp`,
      activeNav: '/search',
      content: `
        ${renderFilterPanel(keyword)}
        ${renderProductTable(matched)}
        <div class="actions-bar">
          <a href="/products" class="btn btn-ghost">← Hiển thị tất cả sản phẩm</a>
        </div>
      `
    })
  );
});

app.get('/filter', (req, res) => {
  const rawMaxPrice = req.query.maxPrice;
  const maxPrice = Number(rawMaxPrice);

  if (rawMaxPrice === undefined || rawMaxPrice.trim() === '' || Number.isNaN(maxPrice) || maxPrice < 0) {
    return res.status(400).send(
      renderLayout({
        title: 'Giá lọc không hợp lệ',
        heading: 'Lọc sản phẩm theo giá tối đa',
        subtitle: 'Giá trị lọc cần là một số lớn hơn hoặc bằng 0',
        activeNav: '/filter',
        content: `
          ${renderFilterPanel('', rawMaxPrice || '')}
          <div class="alert-box">
            Tham số <strong>maxPrice</strong> không hợp lệ. Ví dụ đúng: <code>/filter?maxPrice=1000000</code>
          </div>
          <div class="actions-bar">
            <a href="/products" class="btn btn-ghost">← Xem toàn bộ sản phẩm</a>
          </div>
        `
      })
    );
  }

  const filtered = products.filter((item) => item.price <= maxPrice);

  if (filtered.length === 0) {
    return res.status(404).send(
      renderLayout({
        title: `Giá ≤ ${formatVND(maxPrice)}`,
        heading: `Sản phẩm có giá ≤ ${formatVND(maxPrice)}`,
        subtitle: '0 sản phẩm thỏa mãn điều kiện giá',
        activeNav: '/filter',
        content: `
          ${renderFilterPanel('', maxPrice)}
          <div class="alert-box">
            Không có sản phẩm nào có giá nhỏ hơn hoặc bằng <strong>${formatVND(maxPrice)}</strong>.
          </div>
          <div class="actions-bar">
            <a href="/products" class="btn btn-primary">← Quay lại danh sách sản phẩm</a>
          </div>
        `
      })
    );
  }

  res.send(
    renderLayout({
      title: `Giá ≤ ${formatVND(maxPrice)}`,
      heading: `Sản phẩm có giá ≤ ${formatVND(maxPrice)}`,
      subtitle: `Tìm thấy ${filtered.length} sản phẩm phù hợp`,
      activeNav: '/filter',
      content: `
        ${renderFilterPanel('', maxPrice)}
        ${renderProductTable(filtered)}
        <div class="actions-bar">
          <a href="/products" class="btn btn-ghost">← Hiển thị tất cả sản phẩm</a>
        </div>
      `
    })
  );
});

app.use((req, res) => {
  res.status(404).send(
    renderLayout({
      title: '404 - Không tìm thấy trang',
      heading: '404 - Không tìm thấy trang',
      subtitle: 'Đường dẫn bạn truy cập không tồn tại',
      activeNav: '',
      content: `
        <div class="alert-box">
          Không tìm thấy đường dẫn <code>${req.originalUrl}</code>.
        </div>
        <div class="actions-bar">
          <a href="/products" class="btn btn-primary">← Về danh sách sản phẩm</a>
        </div>
      `
    })
  );
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}/products`);
});
