const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const books = require("./controllers/books");
const users = require("./controllers/users");
const reviews = require("./controllers/reviews");
const auth = require("./middleware/auth");

const app = express();

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// Routes
app.get("/api/books", books.getAllBooks);
app.get("/api/books/isbn/:isbn", books.searchByISBN);
app.get("/api/books/author/:author", books.searchByAuthor);
app.get("/api/books/title/:title", books.searchByTitle);
app.get("/api/books/:bookId/reviews", books.getReviewsForBook);

app.post("/api/users/register", users.register);
app.post("/api/users/login", users.login);

app.post("/api/reviews", auth, reviews.addReview);
app.delete("/api/reviews/:id", auth, reviews.deleteReview);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
