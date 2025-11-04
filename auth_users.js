const express = require('express');
const jwt = require('jsonwebtoken');
const bodyParser = require('body-parser');
let books = require("./booksdb.js");

const regd_users = express.Router();
regd_users.use(bodyParser.json());

let users = [];

const isValid = (username) => users.some(u => u.username === username);
const authenticatedUser = (username, password) => users.some(u => u.username === username && u.password === password);

// Register new user
regd_users.post("/register", (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: "Username and password required" });
  if (isValid(username)) return res.status(400).json({ message: "User already exists" });

  users.push({ username, password });
  res.json({ message: "User registered successfully" });
});

// Login user
regd_users.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  if (authenticatedUser(username, password)) {
    let accessToken = jwt.sign(
      { data: username },
      'access', // secret key
      { expiresIn: '1h' }
    );
    return res.status(200).json({ message: "User logged in successfully", token: accessToken });
  } else {
    return res.status(401).json({ message: "Invalid credentials" });
  }
});

module.exports.authenticated = regd_users;

// Add/Modify review
regd_users.put("/auth/review/:isbn", (req, res) => {
  const { isbn } = req.params;
  const { username, review } = req.body;

  if (books[isbn]) {
    books[isbn].reviews[username] = review;
    return res.json({ message: "Review added/updated successfully", book: books[isbn] });
  }
  res.status(404).json({ message: "Book not found" });
});

// Delete review
regd_users.delete("/auth/review/:isbn", (req, res) => {
  const { isbn } = req.params;
  const { username } = req.body;

  if (books[isbn] && books[isbn].reviews[username]) {
    delete books[isbn].reviews[username];
    return res.json({ message: "Review deleted successfully" });
  }
  res.status(404).json({ message: "Review not found" });
});

module.exports.authenticated = regd_users;
module.exports.users = users;
