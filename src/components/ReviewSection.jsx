 "use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

export default function ReviewSection({ doctorId }) {
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const fetchReviews = async () => {
    try {
      const data = await apiFetch(`/reviews/${doctorId}`);
      setReviews(data);
    } catch {
      setReviews([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [doctorId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;

    setSubmitting(true);
    try {
      const data = await apiFetch("/reviews", {
        method: "POST",
        body: JSON.stringify({ doctorId, rating, comment }),
      });
      setReviews((prev) => [data.review, ...prev]);
      setComment("");
      setRating(5);
      toast.success("Review submitted successfully!");
    } catch (err) {
      toast.error(err.message || "Failed to submit review");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mt-12 border-t border-gray-200 pt-8">
      <h2 className="mb-6 text-2xl font-bold text-sky-900">Reviews</h2>

      {user && (
        <form onSubmit={handleSubmit} className="mb-8 flex flex-col gap-3 rounded-xl border border-gray-200 p-4">
          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="w-32 border-b-2 border-gray-300 px-2 py-2 outline-none focus:border-sky-500"
          >
            {[5, 4, 3, 2, 1].map((r) => (
              <option key={r} value={r}>{r} ⭐</option>
            ))}
          </select>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your experience..."
            required
            rows={3}
            className="border-b-2 border-gray-300 px-2 py-2 outline-none focus:border-sky-500"
          />
          <button
            type="submit"
            disabled={submitting}
            className="self-start rounded-md bg-sky-700 px-6 py-2 text-white hover:bg-sky-800 disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Submit Review"}
          </button>
        </form>
      )}

      {loading ? (
        <p className="text-gray-500">Loading reviews...</p>
      ) : reviews.length === 0 ? (
        <p className="text-gray-500">No reviews yet. Be the first to review!</p>
      ) : (
        <div className="flex flex-col gap-4">
          {reviews.map((r) => (
            <div key={r._id} className="rounded-xl border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-sky-900">{r.userName}</span>
                <span className="text-sm text-yellow-500">{"⭐".repeat(r.rating)}</span>
              </div>
              <p className="mt-2 text-sm text-gray-600">{r.comment}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}