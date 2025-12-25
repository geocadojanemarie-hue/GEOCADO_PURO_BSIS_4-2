"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function HomePage() {
  const [user, setUser] = useState<{ username?: string; email?: string } | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [counts, setCounts] = useState({
    users: 0,
    reports: 0,
    resources: 0,
    updates: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch logged-in user
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("/api/me", { credentials: "include" });
        if (res.ok) {
          const data = await res.json();
          setUser(data);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchUser();
  }, []);

  // Logout
  const handleLogout = async () => {
    try {
      await fetch("/api/logout", { method: "POST", credentials: "include" });
      setUser(null);
      window.location.href = "/login";
    } catch (err) {
      console.error(err);
    }
  };

  // Fetch counts
  const fetchCounts = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/dashboard");
      if (!res.ok) throw new Error("Failed to fetch counts");
      const data = await res.json();
      setCounts(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCounts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="w-full px-4 py-4 bg-white shadow sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 bg-green-900 text-white px-4 py-2 rounded-2xl font-bold text-xl">
            <i className="bi bi-leaf"></i> EnviroReport
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-8 text-slate-700">
            <li>
              <a href="/" onClick={(e) => e.preventDefault()} className="hover:text-green-700">Dashboard</a>
            </li>
            <li>
              <Link href="/admin/report" className="hover:text-green-700">Report</Link>
            </li>
            <li>
              <Link href="/admin/alert" className="hover:text-green-700">Alert Users</Link>
            </li>
            <li>
              <Link href="/admin/resources" className="hover:text-green-700">Upload Resource</Link>
            </li>
            {user ? (
              <>
                <li><span className="text-green-900 font-bold">{user.username} ({user.email})</span></li>
                <li>
                  <button onClick={handleLogout} className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-500">Logout</button>
                </li>
              </>
            ) : (
              <li>
                <Link href="/login" className="bg-green-900 text-white px-6 py-2 rounded-lg hover:bg-green-800">Logout</Link>
              </li>
            )}
          </ul>

          {/* Mobile Button */}
          <button className="lg:hidden text-3xl" onClick={() => setIsMobileMenuOpen(true)}>
            <i className="bi bi-list"></i>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/40 z-50">
          <div className="fixed top-0 left-0 w-64 h-full bg-white shadow-lg p-5">
            <button onClick={() => setIsMobileMenuOpen(false)} className="absolute top-4 right-4 text-2xl">
              <i className="bi bi-x"></i>
            </button>

            <ul className="mt-10 flex flex-col gap-5 text-lg text-slate-700">
              <li><Link href="/" onClick={() => setIsMobileMenuOpen(false)}>Dashboard</Link></li>
              <li><Link href="/admin/report" onClick={() => setIsMobileMenuOpen(false)}>Report</Link></li>
              <li><Link href="/admin/alert" onClick={() => setIsMobileMenuOpen(false)}>Alert</Link></li>
              <li><Link href="/admin/resources" onClick={() => setIsMobileMenuOpen(false)}>Resources</Link></li>
              {user ? (
                <>
                  <li><span className="block mt-4 text-green-900 font-bold">{user.username} ({user.email})</span></li>
                  <li><button onClick={handleLogout} className="block mt-4 bg-red-600 text-white py-2 rounded-lg w-full">Logout</button></li>
                </>
              ) : (
                <li>
                  <Link href="/login" className="block mt-4 bg-green-900 text-white py-2 rounded-lg text-center" onClick={() => setIsMobileMenuOpen(false)}>Logout</Link>
                </li>
              )}
            </ul>
          </div>
        </div>
      )}

      {/* Dashboard */}
      <div className="max-w-6xl mx-auto py-10 px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">Home Dashboard</h1>

        {loading ? (
          <p className="text-center text-gray-500">Loading dashboard...</p>
        ) : error ? (
          <p className="text-center text-red-500">{error}</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white shadow-lg rounded-xl p-6 text-center transform transition hover:-translate-y-1 hover:shadow-xl">
              <h2 className="text-3xl font-bold text-gray-800">{counts.users}</h2>
              <p className="text-gray-500 mt-1">Total Users</p>
            </div>
            <div className="bg-white shadow-lg rounded-xl p-6 text-center transform transition hover:-translate-y-1 hover:shadow-xl">
              <h2 className="text-3xl font-bold text-gray-800">{counts.reports}</h2>
              <p className="text-gray-500 mt-1">Total Reports</p>
            </div>
            <div className="bg-white shadow-lg rounded-xl p-6 text-center transform transition hover:-translate-y-1 hover:shadow-xl">
              <h2 className="text-3xl font-bold text-gray-800">{counts.resources}</h2>
              <p className="text-gray-500 mt-1">Total Resources</p>
            </div>
            <div className="bg-white shadow-lg rounded-xl p-6 text-center transform transition hover:-translate-y-1 hover:shadow-xl">
              <h2 className="text-3xl font-bold text-gray-800">{counts.updates}</h2>
              <p className="text-gray-500 mt-1">Total Updates</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
