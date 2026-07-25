import DoctorCard from "@/components/DoctorCard";

export const metadata = {
  title: "DocAppoint | Home",
  description: "Find and book appointments with trusted doctors near you.",
};

async function getTopDoctors() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/doctors/top-rated`, {
    cache: "no-store",
  });
  if (!res.ok) return [];
  return res.json();
}

const steps = [
  { title: "Find a Doctor", desc: "Browse doctors by specialty, location, or availability." },
  { title: "Book an Appointment", desc: "Pick a time slot that works for you in just a few clicks." },
  { title: "Visit & Get Care", desc: "Show up at your scheduled time and get the care you need." },
];

const specialties = ["Cardiologist", "Dermatologist", "Pediatrician", "Neurologist", "Orthopedic", "Dentist"];

export default async function HomePage() {
  const doctors = await getTopDoctors();

  return (
    <div>
      {/* 1. Hero Banner Section */}
      <section className="bg-sky-50 px-4 py-16 text-center">
        <h1 className="text-4xl font-bold text-sky-900 md:text-5xl">
          Book Your Doctor Appointment, Instantly
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-slate-600">
          DocAppoint connects you with trusted doctors near you — browse, compare, and book in minutes.
        </p>
      </section>

      {/* 2. Top Rated Doctors */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="mb-8 text-center text-3xl font-bold text-sky-900">
          Top Rated Doctors
        </h2>

        {doctors.length === 0 ? (
          <p className="text-center text-gray-500">No doctors available right now.</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
            {doctors.map((doctor) => (
              <DoctorCard key={doctor._id} doctor={doctor} />
            ))}
          </div>
        )}
      </section>

      {/* 3a. Additional Section - How It Works */}
      <section className="bg-slate-50 px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-10 text-center text-3xl font-bold text-sky-900">How It Works</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <div key={step.title} className="rounded-xl bg-white p-6 text-center shadow-sm">
                <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-sky-700 font-bold text-white">
                  {i + 1}
                </div>
                <h3 className="text-lg font-semibold text-sky-900">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3b. Additional Section - Browse by Specialty */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="mb-8 text-center text-3xl font-bold text-sky-900">Browse by Specialty</h2>
        <div className="flex flex-wrap justify-center gap-3">
          {specialties.map((s) => (
            <span
              key={s}
              className="rounded-full border border-sky-200 bg-sky-50 px-5 py-2 text-sm font-medium text-sky-700"
            >
              {s}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}