"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";

type Resource = {
  id: number;
  title: string;
  content: string;
  category: string;
  author: string;
  created_at: string;
};

type Counts = {
  users: number;
  reports: number;
  resources: number;
  updates: number;
};

export default function HomeDashboard() {
  // Navbar state
  const [user, setUser] = useState<{ username?: string; email?: string } | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Dashboard state
  const [counts, setCounts] = useState<Counts>({ users: 0, reports: 0, resources: 0, updates: 0 });
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Scroll to report
  const scrollToReport = () => {
    setIsMobileMenuOpen(false);
    setTimeout(() => {
      document.getElementById("report")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  // Fetch logged-in user
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("/api/me", { credentials: "include" });
        if (res.ok) {
          const data = await res.json();
          setUser(data);
        } else setUser(null);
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
      console.error("Logout error:", err);
    }
  };

  // Fetch dashboard counts and resources
  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const resCounts = await fetch("/api/dashboard");
      if (!resCounts.ok) throw new Error("Failed to fetch dashboard counts");
      const countsData = await resCounts.json();
      setCounts(countsData);

      const resResources = await fetch("/api/resources");
      if (!resResources.ok) throw new Error("Failed to fetch resources");
      const resourcesData = await resResources.json();
      setResources(resourcesData);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <nav className="w-full px-4 py-4 bg-white shadow sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 bg-green-900 text-white px-4 py-2 rounded-2xl font-bold text-xl">
            <i className="bi bi-leaf"></i> EnviroReport
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-8 text-slate-700">
            <li>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="hover:text-green-700 cursor-pointer"
              >
                Home
              </a>
            </li>
            <li>
                <Link href="dashboard_user/report"  className="hover:text-green-700">
                  Report
                </Link>
          
            </li>
            <li>
                 <Link href="dashboard_user/alert"  className="hover:text-green-700">
                  Alert
                </Link>
            </li>

            {user ? (
              <li>
                <button onClick={handleLogout} className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-500">
                  Logout
                </button>
              </li>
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
              <li><Link href="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link></li>
              <li><button onClick={scrollToReport}>Report</button></li>
              <li><button onClick={scrollToReport}>Alert</button></li>
              {user ? (
                <>
                  <li><span className="block mt-4 text-green-900 font-bold">{user.username} ({user.email})</span></li>
                  <li><button onClick={handleLogout} className="block mt-4 bg-red-600 text-white py-2 rounded-lg w-full">Logout</button></li>
                </>
              ) : (
                <li><Link href="/login" className="block mt-4 bg-green-900 text-white py-2 rounded-lg text-center" onClick={() => setIsMobileMenuOpen(false)}>Logout</Link></li>
              )}
            </ul>
          </div>
        </div>
      )}

      {/* DASHBOARD */}
      <div className="min-h-screen bg-gray-100 py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">Home Dashboard</h1>

          {loading ? (
            <p className="text-center text-gray-500">Loading dashboard...</p>
          ) : error ? (
            <p className="text-center text-red-500">{error}</p>
          ) : (
            <>
              {/* Counts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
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

              {/* Resources */}
              <h2 id="report" className="text-2xl font-bold text-gray-800 mb-4">All Resources</h2>
              {resources.length === 0 ? (
                <p className="text-center text-gray-500">No resources available.</p>
              ) : (
                <div className="space-y-4">
                  {resources.map((r) => (
                    <div key={r.id} className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition">
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="text-lg font-semibold text-gray-800">{r.title}</h3>
                        <span className="text-xs text-gray-500">{new Date(r.created_at).toLocaleString()}</span>
                      </div>
                      <p className="text-gray-700 mb-2">{r.content}</p>
                      <div className="flex justify-between text-sm text-gray-500">
                        <span>Category: {r.category}</span>
                        <span>Author: {r.author}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}
