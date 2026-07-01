// src/components/PlaceDetails.jsx
import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  query,
  where,
  onSnapshot,
  serverTimestamp,
  orderBy,
} from "firebase/firestore";
import toast, { Toaster } from "react-hot-toast";

export default function PlaceDetails({ place, user, role }) {
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(0);
  const [text, setText] = useState("");
  const [bookingName, setBookingName] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Fetch reviews in real-time
  useEffect(() => {
    if (!place?.id) return;
    const q = query(
      collection(db, "reviews"),
      where("placeId", "==", place.id),
      orderBy("createdAt", "desc")
    );
    const unsub = onSnapshot(q, (snapshot) => {
      const reviewData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setReviews(reviewData);
    });
    return () => unsub();
  }, [place?.id]);

  // ✅ Add review
  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) return alert("Please sign in to post a review!");
    if (rating === 0) return alert("Please select a rating.");

    try {
      await addDoc(collection(db, "reviews"), {
        placeId: place.id,
        userId: user.uid,
        userName: user.displayName,
        userPhoto: user.photoURL,
        rating,
        text,
        createdAt: serverTimestamp(),
      });
      setRating(0);
      setText("");
      toast.success("⭐ Review added!");
    } catch (error) {
      console.error("Error adding review:", error);
      toast.error("❌ Failed to add review.");
    }
  };

  // ✅ Handle booking
  const handleBooking = async (e) => {
    e.preventDefault();
    if (!user) return alert("Please sign in to book!");
    if (!bookingName || !bookingDate)
      return toast.error("Please fill all booking details.");

    try {
      setLoading(true);
      await addDoc(collection(db, "bookings"), {
        placeId: place.id,
        placeName: place.name,
        userId: user.uid,
        userName: user.displayName,
        bookingName,
        bookingDate,
        createdAt: serverTimestamp(),
      });
      setBookingName("");
      setBookingDate("");
      toast.success("🎟️ Booking confirmed!");
    } catch (error) {
      console.error(error);
      toast.error("❌ Failed to confirm booking.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Star rating component
  const Star = ({ index }) => (
    <span
      onClick={() => setRating(index)}
      className={`cursor-pointer text-2xl select-none ${
        index <= rating ? "text-yellow-400" : "text-gray-300"
      }`}
      style={{ marginRight: "4px" }}
    >
      ★
    </span>
  );

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((sum, r) => sum + (r.rating || 0), 0) / reviews.length
        ).toFixed(1)
      : "No ratings";

  return (
    <div className="p-4 bg-white rounded-lg shadow-md max-w-xl mx-auto border">
      <Toaster position="top-right" />
      {place.imageUrl && (
        <img
          src={place.imageUrl}
          alt={place.name}
          className="w-full h-48 object-cover rounded-lg mb-3"
        />
      )}

      <h2 className="text-2xl font-bold text-green-700 mb-1">{place.name}</h2>
      <p className="text-gray-600 mb-2">{place.description}</p>
      <p className="text-sm text-gray-500 mb-3">📍 Category: {place.category}</p>

      <div className="mb-3">
        <strong>⭐ Average Rating:</strong>{" "}
        <span className="text-yellow-500 font-semibold">{averageRating}</span>
      </div>

      <hr className="my-3" />

      {/* ✅ User-only Booking Section */}
      {role !== "developer" && (
        <div className="mb-5 bg-green-50 p-3 rounded-lg border border-green-200">
          <h3 className="text-lg font-semibold mb-2">🎟️ Book Visit</h3>
          <form onSubmit={handleBooking} className="space-y-2">
            <input
              type="text"
              placeholder="Enter your name"
              value={bookingName}
              onChange={(e) => setBookingName(e.target.value)}
              className="border rounded w-full p-2"
            />
            <input
              type="date"
              value={bookingDate}
              onChange={(e) => setBookingDate(e.target.value)}
              className="border rounded w-full p-2"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              {loading ? "Booking..." : "Confirm Booking"}
            </button>
          </form>
        </div>
      )}

      {/* ✅ Review Section */}
      <div className="mb-4">
        <h3 className="text-lg font-semibold mb-2">User Reviews:</h3>
        {reviews.length === 0 ? (
          <p className="text-gray-500 text-sm">No reviews yet.</p>
        ) : (
          reviews.map((r) => (
            <div key={r.id} className="border-b py-2">
              <div className="flex items-center gap-2 mb-1">
                {r.userPhoto && (
                  <img
                    src={r.userPhoto}
                    alt={r.userName}
                    className="w-6 h-6 rounded-full"
                  />
                )}
                <span className="font-semibold text-sm">{r.userName}</span>
              </div>
              <div className="text-yellow-500 text-sm">
                {"★".repeat(r.rating)}
                <span className="text-gray-300">
                  {"★".repeat(5 - r.rating)}
                </span>
              </div>
              <p className="text-sm text-gray-700">{r.text}</p>
            </div>
          ))
        )}
      </div>

      {/* ✅ Review Form (User only) */}
      {role !== "developer" && (
        <form onSubmit={handleReviewSubmit} className="mt-4">
          <h4 className="font-semibold mb-1">Add Your Review:</h4>
          <div className="flex gap-1 mb-2">
            {[1, 2, 3, 4, 5].map((num) => (
              <Star key={num} index={num} />
            ))}
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write your review..."
            className="border rounded w-full p-2 mb-2"
          ></textarea>
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Submit Review
          </button>
        </form>
      )}
    </div>
  );
}
