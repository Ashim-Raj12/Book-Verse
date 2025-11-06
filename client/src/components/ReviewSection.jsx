import React, { useState, useEffect } from "react";
import axios from "axios";

const ReviewSection = ({ bookId }) => {
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ rating: 5, comment: "" });
  const [loading, setLoading] = useState(false);

  // Clean bookId by removing leading slashes to avoid double slashes in URL
  const cleanBookId = bookId ? bookId.replace(/^\/+/, "") : "";

  useEffect(() => {
    if (cleanBookId) {
      fetchReviews();
    }
  }, [cleanBookId]);

  const fetchReviews = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/books/${encodeURIComponent(
          cleanBookId
        )}/reviews`
      );
      setReviews(response.data);
    } catch (error) {
      console.error("Error fetching reviews:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        `http://localhost:5000/api/reviews`,
        {
          bookId: cleanBookId,
          ...newReview,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setNewReview({ rating: 5, comment: "" });
      fetchReviews();
    } catch (error) {
      console.error("Error adding review:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="review-section mt-4">
      <h4 className="text-lg font-bold mb-2">Reviews</h4>
      {reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        reviews.map((review) => (
          <div key={review._id} className="review border p-2 mb-2 rounded">
            <p>Rating: {review.rating}/5</p>
            <p>{review.comment}</p>
            <p className="text-sm text-gray-500">By: {review.user.username}</p>
          </div>
        ))
      )}
      <form onSubmit={handleSubmit} className="mt-4">
        <select
          value={newReview.rating}
          onChange={(e) =>
            setNewReview({ ...newReview, rating: e.target.value })
          }
          className="border p-2 mr-2"
        >
          {[1, 2, 3, 4, 5].map((num) => (
            <option key={num} value={num}>
              {num}
            </option>
          ))}
        </select>
        <input
          type="text"
          value={newReview.comment}
          onChange={(e) =>
            setNewReview({ ...newReview, comment: e.target.value })
          }
          placeholder="Add a review"
          className="border p-2 flex-1"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 ml-2"
        >
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default ReviewSection;
