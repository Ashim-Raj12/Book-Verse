const Review = require("../models/Review");

// Add or Modify a book review (upsert)
const addReview = async (req, res) => {
  const { bookId, rating, comment } = req.body;
  const userId = req.user.id;
  try {
    console.log(
      `Adding/modifying review for book: ${bookId} by user: ${userId}`
    );
    const existingReview = await Review.findOne({ bookId, user: userId });
    if (existingReview) {
      existingReview.rating = rating;
      existingReview.comment = comment;
      await existingReview.save();
      res.json(existingReview);
    } else {
      const review = new Review({ bookId, user: userId, rating, comment });
      await review.save();
      res.status(201).json(review);
    }
  } catch (error) {
    console.error("Error adding/modifying review:", error);
    res.status(500).json({ error: "Failed to add/modify review" });
  }
};

// Delete their own book review
const deleteReview = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;
  try {
    console.log(`Deleting review: ${id} by user: ${userId}`);
    const review = await Review.findOneAndDelete({ _id: id, user: userId });
    if (!review)
      return res
        .status(404)
        .json({ error: "Review not found or not owned by user" });
    res.json({ message: "Review deleted successfully" });
  } catch (error) {
    console.error("Error deleting review:", error);
    res.status(500).json({ error: "Failed to delete review" });
  }
};

module.exports = { addReview, deleteReview };
