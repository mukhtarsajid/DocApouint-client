"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

export default function MyProfilePage() {
  const { user, login } = useAuth();
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ name: user?.name || "", photo: user?.photo || "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await apiFetch("/auth/profile", {
        method: "PUT",
        body: JSON.stringify(formData),
      });
      login(data.user); // AuthContext-এর user instantly আপডেট হবে
      toast.success("Profile updated successfully!");
      setEditMode(false);
    } catch (err) {
      toast.error(err.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md">
      <h1 className="mb-6 text-2xl font-bold text-sky-900">My Profile</h1>

      <div className="flex flex-col items-center gap-3 rounded-xl border border-gray-200 p-6 shadow-sm">
        <img
          src={user?.photo || "/default-avatar.png"}
          alt={user?.name}
          className="h-24 w-24 rounded-full object-cover"
        />

        {!editMode ? (
          <>
            <h2 className="text-lg font-semibold">{user?.name}</h2>
            <p className="text-sm text-gray-500">{user?.email}</p>
            <button
              onClick={() => setEditMode(true)}
              className="mt-4 rounded-md bg-sky-700 px-6 py-2 text-white hover:bg-sky-800"
            >
              Update Profile
            </button>
          </>
        ) : (
          <form onSubmit={handleSubmit} className="mt-2 flex w-full flex-col gap-4">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="border-b-2 border-gray-300 px-2 py-2 outline-none focus:border-sky-500"
            />
            <input
              type="url"
              name="photo"
              value={formData.photo}
              onChange={handleChange}
              placeholder="Photo URL"
              className="border-b-2 border-gray-300 px-2 py-2 outline-none focus:border-sky-500"
            />

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setEditMode(false)}
                className="flex-1 rounded-md border border-gray-300 py-2 text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 rounded-md bg-sky-700 py-2 text-white hover:bg-sky-800 disabled:opacity-60"
              >
                {loading ? "Saving..." : "Save"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}