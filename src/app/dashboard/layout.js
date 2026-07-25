"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import Spinner from "@/components/Spinner";

export default function DashboardLayout({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user) {
      router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
    }
  }, [loading, user, router, pathname]);

  if (loading) return <Spinner />;
  if (!user) return null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-8 flex gap-4 border-b border-gray-200">
        <Link href="/dashboard/bookings" className="px-4 py-2 font-medium text-sky-700 hover:border-b-2 hover:border-sky-700">
          My Bookings
        </Link>
        <Link href="/dashboard/profile" className="px-4 py-2 font-medium text-sky-700 hover:border-b-2 hover:border-sky-700">
          My Profile
        </Link>
      </div>
      {children}
    </div>
  );
}