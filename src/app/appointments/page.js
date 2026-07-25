"use client";

import { useEffect, useState } from "react";
import DoctorCard from "@/components/DoctorCard";
import Spinner from "@/components/Spinner";
import { apiFetch } from "@/lib/api";

export default function AllAppointmentsPage() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    const fetchDoctors = async () => {
      setLoading(true);
      try {
        const query = search ? `?search=${encodeURIComponent(search)}` : "";
        const data = await apiFetch(`/doctors${query}`);
        setDoctors(data);
      } catch {
        setDoctors([]);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchDoctors, 300);
    return () => clearTimeout(timer);
  }, [search]);

  const sortedDoctors = [...doctors].sort((a, b) => {
    if (sortBy === "fee-low") return a.fee - b.fee;
    if (sortBy === "fee-high") return b.fee - a.fee;
    if (sortBy === "rating") return b.rating - a.rating;
    return 0;
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-8 text-center text-3xl font-bold text-sky-900">All Appointments</h1>

      <div className="mx-auto mb-8 flex max-w-2xl flex-col gap-3 sm:flex-row">
        <input
          type="text"
          placeholder="Search by doctor name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 rounded-md border border-gray-300 px-4 py-2 outline-none focus:border-sky-500"
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="rounded-md border border-gray-300 px-4 py-2 outline-none focus:border-sky-500"
        >
          <option value="default">Sort By</option>
          <option value="fee-low">Fee: Low to High</option>
          <option value="fee-high">Fee: High to Low</option>
          <option value="rating">Highest Rated</option>
        </select>
      </div>

      {loading ? (
        <Spinner />
      ) : sortedDoctors.length === 0 ? (
        <p className="text-center text-gray-500">No doctors found.</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {sortedDoctors.map((doctor) => (
            <DoctorCard key={doctor._id} doctor={doctor} />
          ))}
        </div>
      )}
    </div>
  );
}