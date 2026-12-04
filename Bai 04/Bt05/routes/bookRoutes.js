const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');

router.get('/', (req, res) => res.redirect('/books'));
router.get('/books', bookController.listBooks);
router.get('/books/new', bookController.showCreateForm);
router.post('/books', bookController.createBook);
router.get('/books/:code', bookController.showDetail);
router.get('/books/:code/edit', bookController.showEditForm);
router.post('/books/:code', bookController.updateBook);
router.post('/books/:code/delete', bookController.deleteBook);

module.exports = router;
