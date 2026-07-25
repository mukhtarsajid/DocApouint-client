 "use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { apiFetch } from "@/lib/api";
import Spinner from "@/components/Spinner";
import UpdateAppointmentModal from "@/components/UpdateAppointmentModal";

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingBooking, setEditingBooking] = useState(null);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const data = await apiFetch("/appointments/my-bookings");
      setBookings(data);
    } catch {
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleDelete = async (id) => {
    try {
      await apiFetch(`/appointments/${id}`, { method: "DELETE" });
      setBookings((prev) => prev.filter((b) => b._id !== id));
      toast.success("Appointment deleted successfully!");
    } catch (err) {
      toast.error(err.message || "Failed to delete");
    }
  };

  const handleUpdated = (updated) => {
    setBookings((prev) => prev.map((b) => (b._id === updated._id ? updated : b)));
    setEditingBooking(null);
  };

  if (loading) return <Spinner />;

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-sky-900">My Bookings</h1>

      {bookings.length === 0 ? (
        <p className="text-gray-500">You have no appointments yet.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {bookings.map((b) => (
            <div key={b._id} className="rounded-xl border border-gray-200 p-4 shadow-sm">
              <h3 className="text-lg font-semibold text-sky-900">{b.doctorName}</h3>
              <p className="text-sm text-gray-600">Patient: {b.patientName}</p>
              <p className="text-sm text-gray-600">Gender: {b.gender}</p>
              <p className="text-sm text-gray-600">Phone: {b.phone}</p>
              <p className="text-sm text-gray-600">Date: {b.appointmentDate} at {b.appointmentTime}</p>

              <div className="mt-4 flex gap-3">
                <button
                  onClick={() => setEditingBooking(b)}
                  className="flex-1 rounded-md bg-sky-700 py-2 text-white hover:bg-sky-800"
                >
                  Update
                </button>
                <button
                  onClick={() => handleDelete(b._id)}
                  className="flex-1 rounded-md bg-red-500 py-2 text-white hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editingBooking && (
        <UpdateAppointmentModal
          booking={editingBooking}
          onClose={() => setEditingBooking(null)}
          onUpdated={handleUpdated}
        />
      )}
    </div>
  );
}