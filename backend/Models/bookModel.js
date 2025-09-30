const mongoose = require('mongoose');

// need to create schema, which is like template
const bookSchema = new mongoose.Schema({
    title: String,
    author: String,
    isbn: String,
    edition: Number
});

// we then define that object references that schema and give it a name
const Book = mongoose.model('Book', bookSchema);

// we export object, so we can reference it on other files
// we will use our object in controllers, so that we can interface with database
module.exports = Book;