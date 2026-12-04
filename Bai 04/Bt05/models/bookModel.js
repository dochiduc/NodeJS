const CURRENT_YEAR = new Date().getFullYear();

let books = [
  {
    code: 'BK01',
    title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
    author: 'Robert C. Martin',
    genre: 'Công nghệ thông tin',
    year: 2008,
    quantity: 12
  },
  {
    code: 'BK02',
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt & David Thomas',
    genre: 'Công nghệ thông tin',
    year: 2019,
    quantity: 8
  },
  {
    code: 'BK03',
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    genre: 'Hệ thống & Dữ liệu',
    year: 2017,
    quantity: 6
  },
  {
    code: 'BK04',
    title: 'Dune',
    author: 'Frank Herbert',
    genre: 'Khoa học viễn tưởng',
    year: 1965,
    quantity: 10
  },
  {
    code: 'BK05',
    title: 'Foundation',
    author: 'Isaac Asimov',
    genre: 'Khoa học viễn tưởng',
    year: 1951,
    quantity: 7
  },
  {
    code: 'BK06',
    title: 'Nhà Giả Kim',
    author: 'Paulo Coelho',
    genre: 'Văn học',
    year: 1988,
    quantity: 15
  },
  {
    code: 'BK07',
    title: 'Tuổi Thơ Dữ Dội',
    author: 'Phùng Quán',
    genre: 'Văn học Việt Nam',
    year: 1988,
    quantity: 9
  },
  {
    code: 'BK08',
    title: 'Atomic Habits',
    author: 'James Clear',
    genre: 'Kỹ năng sống',
    year: 2018,
    quantity: 14
  },
  {
    code: 'BK09',
    title: 'Tư Duy Nhanh Và Chậm',
    author: 'Daniel Kahneman',
    genre: 'Tâm lý học',
    year: 2011,
    quantity: 5
  },
  {
    code: 'BK10',
    title: 'Lược Sử Thời Gian',
    author: 'Stephen Hawking',
    genre: 'Khoa học',
    year: 1988,
    quantity: 8
  },
  {
    code: 'BK11',
    title: 'Grokking Algorithms',
    author: 'Aditya Y. Bhargava',
    genre: 'Thuật toán',
    year: 2016,
    quantity: 11
  }
];

function validateBookData(input, { isUpdate = false, existingCode = null } = {}) {
  const errors = [];

  const code = (input.code || '').trim().toUpperCase();
  const title = (input.title || '').trim();
  const author = (input.author || '').trim();
  const genre = (input.genre || '').trim();

  const rawYear = input.year === undefined || input.year === null ? '' : String(input.year).trim();
  const rawQty = input.quantity === undefined || input.quantity === null ? '' : String(input.quantity).trim();

  const year = Number(rawYear);
  const quantity = Number(rawQty);

  if (!code) {
    errors.push('Mã sách không được để trống.');
  } else if (!/^[A-Z0-9_-]{2,15}$/.test(code)) {
    errors.push('Mã sách chỉ gồm chữ in hoa, số, gạch ngang hoặc gạch dưới (2-15 ký tự).');
  } else {
    const duplicate = books.some(
      (b) => b.code.toUpperCase() === code && (!isUpdate || b.code.toUpperCase() !== (existingCode || '').toUpperCase())
    );
    if (duplicate) {
      errors.push(`Mã sách "${code}" đã tồn tại trong hệ thống.`);
    }
  }

  if (!title || title.length < 2) {
    errors.push('Tên sách phải có ít nhất 2 ký tự.');
  }

  if (!author || author.length < 2) {
    errors.push('Tên tác giả phải có ít nhất 2 ký tự.');
  }

  if (!genre || genre.length < 2) {
    errors.push('Thể loại phải có ít nhất 2 ký tự.');
  }

  if (!rawYear || !Number.isInteger(year) || year < 1450 || year > CURRENT_YEAR) {
    errors.push(`Năm xuất bản phải là số nguyên từ 1450 đến ${CURRENT_YEAR}.`);
  }

  if (!rawQty || !Number.isInteger(quantity) || quantity < 0) {
    errors.push('Số lượng phải là số nguyên lớn hơn hoặc bằng 0.');
  }

  return {
    errors,
    data: {
      code,
      title,
      author,
      genre,
      year,
      quantity
    }
  };
}

function getAllBooks() {
  return books;
}

function getBookByCode(code) {
  const target = (code || '').trim().toUpperCase();
  return books.find((b) => b.code.toUpperCase() === target) || null;
}

function searchBooks(keyword) {
  const q = (keyword || '').trim().toLowerCase();
  if (!q) return books;

  return books.filter(
    (b) =>
      b.code.toLowerCase().includes(q) ||
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.genre.toLowerCase().includes(q)
  );
}

function createBook(bookObj) {
  books.push(bookObj);
  return bookObj;
}

function updateBook(code, updatedObj) {
  const target = (code || '').trim().toUpperCase();
  const idx = books.findIndex((b) => b.code.toUpperCase() === target);
  if (idx === -1) return null;

  books[idx] = { ...updatedObj };
  return books[idx];
}

function deleteBook(code) {
  const target = (code || '').trim().toUpperCase();
  const idx = books.findIndex((b) => b.code.toUpperCase() === target);
  if (idx === -1) return false;

  books.splice(idx, 1);
  return true;
}

module.exports = {
  validateBookData,
  getAllBooks,
  getBookByCode,
  searchBooks,
  createBook,
  updateBook,
  deleteBook
};
