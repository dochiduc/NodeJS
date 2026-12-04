const bookModel = require('../models/bookModel');

function listBooks(req, res) {
  const keyword = (req.query.q || '').trim();
  const list = keyword ? bookModel.searchBooks(keyword) : bookModel.getAllBooks();
  const totalCopies = list.reduce((sum, item) => sum + item.quantity, 0);

  res.render('index', {
    title: 'Danh sách sách',
    books: list,
    keyword,
    totalCopies,
    message: req.query.msg || null
  });
}

function showDetail(req, res, next) {
  const book = bookModel.getBookByCode(req.params.code);
  if (!book) {
    const err = new Error(`Không tìm thấy sách có mã "${req.params.code}".`);
    err.statusCode = 404;
    return next(err);
  }

  res.render('detail', {
    title: `Chi tiết: ${book.title}`,
    book
  });
}

function showCreateForm(req, res) {
  res.render('form', {
    title: 'Thêm sách mới',
    mode: 'create',
    actionUrl: '/books',
    book: { code: '', title: '', author: '', genre: '', year: '', quantity: '' },
    errors: []
  });
}

function createBook(req, res) {
  const { errors, data } = bookModel.validateBookData(req.body, { isUpdate: false });

  if (errors.length > 0) {
    return res.status(400).render('form', {
      title: 'Thêm sách mới',
      mode: 'create',
      actionUrl: '/books',
      book: {
        code: (req.body.code || '').trim(),
        title: (req.body.title || '').trim(),
        author: (req.body.author || '').trim(),
        genre: (req.body.genre || '').trim(),
        year: req.body.year || '',
        quantity: req.body.quantity || ''
      },
      errors
    });
  }

  bookModel.createBook(data);
  res.redirect(`/books?msg=${encodeURIComponent(`Đã thêm sách "${data.title}" (${data.code}).`)}`);
}

function showEditForm(req, res, next) {
  const book = bookModel.getBookByCode(req.params.code);
  if (!book) {
    const err = new Error(`Không tìm thấy sách có mã "${req.params.code}" để chỉnh sửa.`);
    err.statusCode = 404;
    return next(err);
  }

  res.render('form', {
    title: `Sửa sách: ${book.title}`,
    mode: 'edit',
    actionUrl: `/books/${encodeURIComponent(book.code)}`,
    book,
    errors: []
  });
}

function updateBook(req, res, next) {
  const existing = bookModel.getBookByCode(req.params.code);
  if (!existing) {
    const err = new Error(`Không tìm thấy sách có mã "${req.params.code}" để cập nhật.`);
    err.statusCode = 404;
    return next(err);
  }

  const { errors, data } = bookModel.validateBookData(req.body, {
    isUpdate: true,
    existingCode: existing.code
  });

  if (errors.length > 0) {
    return res.status(400).render('form', {
      title: `Sửa sách: ${existing.title}`,
      mode: 'edit',
      actionUrl: `/books/${encodeURIComponent(existing.code)}`,
      book: {
        code: (req.body.code || '').trim(),
        title: (req.body.title || '').trim(),
        author: (req.body.author || '').trim(),
        genre: (req.body.genre || '').trim(),
        year: req.body.year || '',
        quantity: req.body.quantity || ''
      },
      errors
    });
  }

  bookModel.updateBook(existing.code, data);
  res.redirect(`/books/${encodeURIComponent(data.code)}`);
}

function deleteBook(req, res, next) {
  const existing = bookModel.getBookByCode(req.params.code);
  if (!existing) {
    const err = new Error(`Không tìm thấy sách có mã "${req.params.code}" để xóa.`);
    err.statusCode = 404;
    return next(err);
  }

  bookModel.deleteBook(existing.code);
  res.redirect(`/books?msg=${encodeURIComponent(`Đã xóa sách "${existing.title}" (${existing.code}).`)}`);
}

module.exports = {
  listBooks,
  showDetail,
  showCreateForm,
  createBook,
  showEditForm,
  updateBook,
  deleteBook
};
