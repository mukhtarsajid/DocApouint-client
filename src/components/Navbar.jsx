"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = (
    <>
      <Link href="/" onClick={() => setMenuOpen(false)} className="text-gray-700 hover:text-sky-700 dark:text-gray-200">Home</Link>
      <Link href="/appointments" onClick={() => setMenuOpen(false)} className="text-gray-700 hover:text-sky-700 dark:text-gray-200">All Appointment</Link>
      <Link href="/dashboard" onClick={() => setMenuOpen(false)} className="text-gray-700 hover:text-sky-700 dark:text-gray-200">Dashboard</Link>
    </>
  );

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm dark:bg-slate-900">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">🩺</span>
          <span className="text-xl font-bold text-sky-700">DocAppoint</span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">{navLinks}</div>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          {!user ? (
            <>
              <Link href="/login" className="rounded-md px-4 py-2 text-sky-700 hover:bg-sky-50">Login</Link>
              <Link href="/register" className="rounded-md bg-sky-700 px-4 py-2 text-white hover:bg-sky-800">Register</Link>
            </>
          ) : (
            <>
              <img src={user?.photo || "/default-avatar.png"} alt={user?.name || "User"} className="h-9 w-9 rounded-full object-cover" />
              <button onClick={logout} className="rounded-md bg-red-500 px-4 py-2 text-white hover:bg-red-600">Logout</button>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button onClick={() => setMenuOpen(!menuOpen)} className="flex flex-col gap-1.5" aria-label="Toggle menu">
            <span className="h-0.5 w-6 bg-gray-700 dark:bg-gray-200" />
            <span className="h-0.5 w-6 bg-gray-700 dark:bg-gray-200" />
            <span className="h-0.5 w-6 bg-gray-700 dark:bg-gray-200" />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="flex flex-col gap-4 border-t border-gray-100 px-4 py-4 dark:border-slate-700 md:hidden">
          {navLinks}
          {!user ? (
            <div className="flex flex-col gap-2">
              <Link href="/login" onClick={() => setMenuOpen(false)} className="rounded-md px-4 py-2 text-center text-sky-700 hover:bg-sky-50">Login</Link>
              <Link href="/register" onClick={() => setMenuOpen(false)} className="rounded-md bg-sky-700 px-4 py-2 text-center text-white hover:bg-sky-800">Register</Link>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <img src={user?.photo || "/default-avatar.png"} alt={user?.name || "User"} className="h-9 w-9 rounded-full object-cover" />
              <button onClick={() => { logout(); setMenuOpen(false); }} className="rounded-md bg-red-500 px-4 py-2 text-white hover:bg-red-600">Logout</button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}