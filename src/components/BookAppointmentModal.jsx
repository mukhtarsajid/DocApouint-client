 "use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

export default function BookAppointmentModal({ doctor, onClose }) {
  const { user } = useAuth();
  const router = useRouter();

  const [formData, setFormData] = useState({
    patientName: "",
    gender: "Male",
    phone: "",
    appointmentDate: "",
    appointmentTime: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      router.push("/login");
      return;
    }

    setLoading(true);
    try {
      await apiFetch("/appointments", {
        method: "POST",
        body: JSON.stringify({
          ...formData,
          doctorId: doctor._id,
          doctorName: doctor.name,
        }),
      });
      toast.success("Appointment booked successfully!");
      onClose();
    } catch (err) {
      toast.error(err.message || "Failed to book appointment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6">
        <h2 className="mb-4 text-xl font-bold text-sky-900">Book Appointment with {doctor.name}</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="patientName"
            placeholder="Patient Name"
            value={formData.patientName}
            onChange={handleChange}
            required
            className="border-b-2 border-gray-300 px-2 py-2 outline-none focus:border-sky-500"
          />

          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="border-b-2 border-gray-300 px-2 py-2 outline-none focus:border-sky-500"
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
            className="border-b-2 border-gray-300 px-2 py-2 outline-none focus:border-sky-500"
          />

          <input
            type="date"
            name="appointmentDate"
            value={formData.appointmentDate}
            onChange={handleChange}
            required
            className="border-b-2 border-gray-300 px-2 py-2 outline-none focus:border-sky-500"
          />

          <input
            type="time"
            name="appointmentTime"
            value={formData.appointmentTime}
            onChange={handleChange}
            required
            className="border-b-2 border-gray-300 px-2 py-2 outline-none focus:border-sky-500"
          />

          <div className="mt-2 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-md border border-gray-300 py-2 text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 rounded-md bg-sky-700 py-2 text-white hover:bg-sky-800 disabled:opacity-60"
            >
              {loading ? "Booking..." : "Confirm"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}