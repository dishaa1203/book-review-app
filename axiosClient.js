const axios = require("axios");
const BASE_URL = "http://localhost:5000";

// Task 10: Get all books (async/await)
async function getAllBooks() {
  const res = await axios.get(`${BASE_URL}/`);
  console.log("All Books:", res.data);
}

// Task 11: Search by ISBN (Promises)
function getBookByISBN(isbn) {
  axios.get(`${BASE_URL}/isbn/${isbn}`)
    .then(res => console.log("Book by ISBN:", res.data))
    .catch(err => console.error(err.response.data));
}

// Task 12: Search by Author (async/await)
async function getBooksByAuthor(author) {
  const res = await axios.get(`${BASE_URL}/author/${author}`);
  console.log("Books by Author:", res.data);
}

// Task 13: Search by Title (async/await)
async function getBooksByTitle(title) {
  const res = await axios.get(`${BASE_URL}/title/${title}`);
  console.log("Books by Title:", res.data);
}

// Run all
(async () => {
  await getAllBooks();
  getBookByISBN("9781491904244");
  await getBooksByAuthor("Addy Osmani");
  await getBooksByTitle("Speaking");
})();
