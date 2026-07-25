 import Link from "next/link";

export const metadata = {
  title: "DocAppoint | Page Not Found",
};

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-6xl font-bold text-sky-700">404</h1>
      <p className="mt-4 text-lg text-gray-600">
        Oops! The page you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-md bg-sky-700 px-6 py-2 text-white hover:bg-sky-800"
      >
        Go back home
      </Link>
    </div>
  );
}