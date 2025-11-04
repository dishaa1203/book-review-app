const express = require('express');
let books = require("./booksdb.js");

const public_users = express.Router();

// Task 1: Get all books
public_users.get('/', (req, res) => {
  res.json(books);
});

// Task 2: Get book by ISBN
public_users.get('/isbn/:isbn', (req, res) => {
  const book = books[req.params.isbn];
  if (book) {
    res.json(book);
  } else {
    res.status(404).json({ message: "Book not found" });
  }
});

// Task 3: Get books by Author
public_users.get('/author/:author', (req, res) => {
  const author = req.params.author.toLowerCase();
  const filtered = Object.values(books).filter(b => b.author.toLowerCase() === author);
  if (filtered.length > 0) {
    res.json(filtered);
  } else {
    res.status(404).json({ message: "No books found by this author" });
  }
});

// Task 4: Get books by Title
public_users.get('/title/:title', (req, res) => {
  const title = req.params.title.toLowerCase();
  const filtered = Object.values(books).filter(b => b.title.toLowerCase().includes(title));
  if (filtered.length > 0) {
    res.json(filtered);
  } else {
    res.status(404).json({ message: "No books found with this title" });
  }
});

// Task 5: Get book reviews
public_users.get('/review/:isbn', (req, res) => {
  const book = books[req.params.isbn];
  if (book) {
    res.json(book.reviews);
  } else {
    res.status(404).json({ message: "Book not found" });
  }
});

module.exports.general = public_users;
