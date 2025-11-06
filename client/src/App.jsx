import { useState, useEffect } from "react";
import axios from "axios";
import SearchBar from "./components/SearchBar";
import BookList from "./components/BookList";
import BookCard from "./components/BookCard";
import ReviewSection from "./components/ReviewSection";
import AuthModal from "./components/AuthModal";

function App() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [user, setUser] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  useEffect(() => {
    const fetchAllBooks = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/books");
        setBooks(response.data);
      } catch (error) {
        console.error("Error fetching all books:", error);
      }
    };
    fetchAllBooks();
  }, []);

  const handleSearch = async (searchType, query) => {
    try {
      let url;
      if (searchType === "title") {
        url = `http://localhost:5000/api/books/title/${encodeURIComponent(
          query
        )}`;
      } else if (searchType === "author") {
        url = `http://localhost:5000/api/books/author/${encodeURIComponent(
          query
        )}`;
      } else if (searchType === "isbn") {
        url = `http://localhost:5000/api/books/isbn/${encodeURIComponent(
          query
        )}`;
      }
      const response = await axios.get(url);
      // For ISBN, response.data is a single book object, so wrap in array
      const booksData = searchType === "isbn" ? [response.data] : response.data;
      setBooks(booksData);
      setSelectedBook(null);
    } catch (error) {
      console.error("Error searching books:", error);
    }
  };

  const handleBookSelect = (book) => {
    setSelectedBook(book);
  };

  const handleAuthSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <div className="App container mx-auto p-4">
      <header className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">BookVerse</h1>
        <div>
          {user ? (
            <div>
              <span>Welcome, {user.username}!</span>
              <button
                onClick={handleLogout}
                className="ml-2 bg-red-500 text-white px-4 py-2 rounded"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => setAuthModalOpen(true)}
              className="bg-blue-500 text-white px-4 py-2 rounded"
            >
              Login/Register
            </button>
          )}
        </div>
      </header>
      <SearchBar onSearch={handleSearch} />
      {selectedBook ? (
        <div>
          <BookCard book={selectedBook} />
          <ReviewSection bookId={selectedBook.key} />
          <button
            onClick={() => setSelectedBook(null)}
            className="mt-4 bg-gray-500 text-white px-4 py-2 rounded"
          >
            Back to List
          </button>
        </div>
      ) : (
        <BookList books={books} onBookSelect={handleBookSelect} />
      )}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
      />
    </div>
  );
}

export default App;
