import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  onSnapshot,
} from "firebase/firestore";

export default function ReviewSection({ placeId, user }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(null);
  const [comment, setComment] = useState("");
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    if (!placeId) return;
    const q = query(collection(db, "reviews"), where("placeId", "==", placeId));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setReviews(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    return unsubscribe;
  }, [placeId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      alert("You must be logged in to post a review!");
      return;
    }

    if (rating === 0) {
      alert("Please select a rating.");
      return;
    }

    try {
      await addDoc(collection(db, "reviews"), {
        placeId,
        userEmail: user.email,
        rating,
        comment,
        createdAt: new Date(),
      });
      setRating(0);
      setComment("");
    } catch (error) {
      console.error("Error submitting review:", error);
    }
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-md mt-4">
      <h3 className="text-lg font-bold mb-2">User Reviews</h3>

      {/* Star rating system */}
      <div className="flex items-center mb-3">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            type="button"
            key={star}
            onClick={() => setRating(star)}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(null)}
            className="text-2xl focus:outline-none"
          >
            {star <= (hover || rating) ? "⭐" : "☆"}
          </button>
        ))}
      </div>

      {/* Comment box */}
      <form onSubmit={handleSubmit}>
        <textarea
          className="w-full border border-gray-300 rounded-md p-2 mb-2"
          placeholder="Write your review..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={3}
          required
        />
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Submit Review
        </button>
      </form>

      {/* Display existing reviews */}
      <div className="mt-4">
        {reviews.length === 0 ? (
          <p className="text-gray-600 text-sm">No reviews yet. Be the first!</p>
        ) : (
          reviews.map((r) => (
            <div
              key={r.id}
              className="border-t border-gray-200 mt-2 pt-2 text-sm"
            >
              <div className="flex justify-between items-center">
                <p className="font-semibold">{r.userEmail}</p>
                <p>{"⭐".repeat(r.rating)}</p>
              </div>
              <p>{r.comment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

