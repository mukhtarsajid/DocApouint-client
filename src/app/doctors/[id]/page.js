 "use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { apiFetch } from "@/lib/api";
import Spinner from "@/components/Spinner";
import BookAppointmentModal from "@/components/BookAppointmentModal";
import ReviewSection from "@/components/ReviewSection";

export default function DoctorDetailsPage() {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const data = await apiFetch(`/doctors/${id}`);
        setDoctor(data);
      } catch {
        setDoctor(null);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctor();
  }, [id]);

  if (loading) return <Spinner />;
  if (!doctor) return <p className="py-20 text-center text-gray-500">Doctor not found.</p>;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <img src={doctor.image} alt={doctor.name} className="h-80 w-full rounded-xl object-cover" />

        <div>
          <h1 className="text-3xl font-bold text-sky-900">{doctor.name}</h1>
          <p className="mt-1 text-lg text-sky-600">{doctor.specialty}</p>
          <p className="mt-4 text-gray-600">{doctor.description}</p>

          <div className="mt-4 space-y-1 text-sm text-gray-700">
            <p><span className="font-semibold">Hospital:</span> {doctor.hospital}</p>
            <p><span className="font-semibold">Location:</span> {doctor.location}</p>
            <p><span className="font-semibold">Experience:</span> {doctor.experience}</p>
            <p><span className="font-semibold">Fee:</span> ৳{doctor.fee}</p>
            <p><span className="font-semibold">Availability:</span> {doctor.availability.join(", ")}</p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="mt-6 rounded-md bg-sky-700 px-6 py-2 text-white hover:bg-sky-800"
          >
            Book Appointment
          </button>
        </div>
      </div>

      <ReviewSection doctorId={doctor._id} />

      {showModal && (
        <BookAppointmentModal doctor={doctor} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}