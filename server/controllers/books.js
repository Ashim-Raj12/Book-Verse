const axios = require("axios");
const Review = require("../models/Review");

// Get all books from Open Library API using async/await
const getAllBooks = async (req, res) => {
  try {
    console.log("Fetching all books...");
    const response = await axios.get(
      "https://openlibrary.org/search.json?q=subject:fiction&limit=20"
    );
    const books = response.data.docs.map((doc) => ({
      key: doc.key,
      title: doc.title,
      author: doc.author_name ? doc.author_name.join(", ") : "Unknown",
      isbn: doc.isbn ? doc.isbn[0] : "N/A",
      publishedDate: doc.first_publish_year || "Unknown",
      description: doc.first_sentence
        ? doc.first_sentence.join(" ")
        : "No description available",
    }));
    res.json(books);
  } catch (error) {
    console.error("Error fetching all books:", error);
    res.status(500).json({ error: "Failed to fetch books" });
  }
};

// Search books by ISBN using Promises
const searchByISBN = (req, res) => {
  const { isbn } = req.params;
  console.log(`Searching book by ISBN: ${isbn}`);
  axios
    .get(`https://openlibrary.org/isbn/${isbn}.json`)
    .then((response) => {
      const doc = response.data;
      const book = {
        key: doc.key,
        title: doc.title,
        author: doc.authors
          ? doc.authors.map((a) => a.name).join(", ")
          : "Unknown",
        isbn: doc.isbn_13
          ? doc.isbn_13[0]
          : doc.isbn_10
          ? doc.isbn_10[0]
          : isbn,
        publishedDate: doc.publish_date || "Unknown",
        description: doc.description
          ? typeof doc.description === "string"
            ? doc.description
            : doc.description.value
          : "No description available",
      };
      res.json(book);
    })
    .catch((error) => {
      console.error("Error searching by ISBN:", error);
      res.status(500).json({ error: "Book not found" });
    });
};

// Search books by Author using async/await
const searchByAuthor = async (req, res) => {
  const { author } = req.params;
  try {
    console.log(`Searching books by author: ${author}`);
    const response = await axios.get(
      `https://openlibrary.org/search.json?author=${encodeURIComponent(
        author
      )}&limit=20`
    );
    const books = response.data.docs.map((doc) => ({
      key: doc.key,
      title: doc.title,
      author: doc.author_name ? doc.author_name.join(", ") : "Unknown",
      isbn: doc.isbn ? doc.isbn[0] : "N/A",
      publishedDate: doc.first_publish_year || "Unknown",
      description: doc.first_sentence
        ? doc.first_sentence.join(" ")
        : "No description available",
    }));
    res.json(books);
  } catch (error) {
    console.error("Error searching by author:", error);
    res.status(500).json({ error: "Failed to search by author" });
  }
};

// Search books by Title using async/await
const searchByTitle = async (req, res) => {
  const { title } = req.params;
  try {
    console.log(`Searching books by title: ${title}`);
    const response = await axios.get(
      `https://openlibrary.org/search.json?title=${encodeURIComponent(
        title
      )}&limit=20`
    );
    const books = response.data.docs.map((doc) => ({
      key: doc.key,
      title: doc.title,
      author: doc.author_name ? doc.author_name.join(", ") : "Unknown",
      isbn: doc.isbn ? doc.isbn[0] : "N/A",
      publishedDate: doc.first_publish_year || "Unknown",
      description: doc.first_sentence
        ? doc.first_sentence.join(" ")
        : "No description available",
    }));
    res.json(books);
  } catch (error) {
    console.error("Error searching by title:", error);
    res.status(500).json({ error: "Failed to search by title" });
  }
};

// Get all reviews for a specific book
const getReviewsForBook = async (req, res) => {
  const encodedBookId = req.params.bookId;
  const bookId = decodeURIComponent(encodedBookId);
  try {
    console.log(`Fetching reviews for book: ${bookId}`);
    const reviews = await Review.find({ bookId }).populate("user", "username");
    res.json(reviews);
  } catch (error) {
    console.error("Error fetching reviews:", error);
    res.status(500).json({ error: "Failed to fetch reviews" });
  }
};

module.exports = {
  getAllBooks,
  searchByISBN,
  searchByAuthor,
  searchByTitle,
  getReviewsForBook,
};
