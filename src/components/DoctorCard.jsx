 "use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function DoctorCard({ doctor }) {
  const router = useRouter();
  const { user } = useAuth();

  const handleViewDetails = () => {
    if (user) {
      router.push(`/doctors/${doctor._id}`);
    } else {
      router.push("/login");
    }
  };

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 shadow-sm transition hover:shadow-md">
      <img
        src={doctor.image}
        alt={doctor.name}
        className="h-48 w-full object-cover"
      />
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-lg font-semibold text-sky-900">{doctor.name}</h3>
        <p className="text-sm text-sky-600">{doctor.specialty}</p>
        <p className="mt-1 text-sm text-gray-500">{doctor.hospital}, {doctor.location}</p>
        <p className="mt-1 text-sm text-gray-500">Experience: {doctor.experience}</p>
        <p className="mt-1 text-sm font-medium text-gray-700">Fee: ৳{doctor.fee}</p>

        <button
          onClick={handleViewDetails}
          className="mt-auto rounded-md bg-sky-700 py-2 text-white hover:bg-sky-800"
        >
          View Details
        </button>
      </div>
    </div>
  );
}