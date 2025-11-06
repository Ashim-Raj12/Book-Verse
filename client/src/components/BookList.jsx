import React from "react";

const BookList = ({ books, onBookSelect }) => {
  if (!books || books.length === 0) {
    return <p>No books found.</p>;
  }

  return (
    <div className="book-list">
      {books.map((book) => (
        <div
          key={book.key}
          className="book-item border p-4 mb-2 rounded"
          onClick={() => onBookSelect(book)}
        >
          <h3 className="text-lg font-bold">{book.title}</h3>
          <p className="text-gray-600">Author: {book.author}</p>
          <p className="text-gray-600">ISBN: {book.isbn}</p>
          <p className="text-gray-600">Published: {book.publishedDate}</p>
        </div>
      ))}
    </div>
  );
};

export default BookList;
