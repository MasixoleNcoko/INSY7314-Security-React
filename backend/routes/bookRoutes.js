// Call in epress, to use its methods
const express = require('express')
const {findOneAndReplace} = require('../Models/bookModel');

// Call functions from controllers
const {getBooks, getBook, createBook, updateBook, deleteBook} = require('../controllers/bookController');

// Set up router instance
const router = express.Router();

router.get('/', getBooks);

router.get('/:id', getBook);

router.post('/', createBook);

router.put('/:id', updateBook);

router.delete('/:id', deleteBook);

// Export routes
module.exports = router;