import React from "react";

const BookCard = ({ book }) => {
  return (
    <div className="book-card border p-4 rounded shadow-md mb-4">
      <h3 className="text-xl font-bold mb-2">{book.title}</h3>
      <p className="text-gray-700 mb-1">Author: {book.author}</p>
      <p className="text-gray-700 mb-1">ISBN: {book.isbn}</p>
      <p className="text-gray-700 mb-1">Published: {book.publishedDate}</p>
      <p className="text-gray-700 mb-2">Description: {book.description}</p>
      <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        View Details
      </button>
    </div>
  );
};

export default BookCard;
