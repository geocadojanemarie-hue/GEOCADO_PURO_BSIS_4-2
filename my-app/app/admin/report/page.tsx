"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminReportPage() {
  const router = useRouter();
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchReports = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/reports");
      const data = await res.json();
      setReports(data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch reports");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const updateStatus = async (id: number, status: string) => {
    try {
      const res = await fetch(`/api/reports/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Failed to update status");

      setReports((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status } : r))
      );
      setSuccess(`Report ${status.toLowerCase()} successfully`);
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      console.error(err);
      setError("Failed to update report");
      setTimeout(() => setError(""), 3000);
    }
  };

  const statusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-700";
      case "Denied":
        return "bg-red-100 text-red-700";
      case "Resolved":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-6xl mx-auto">

        {/* BACK BUTTON */}
        <button
          onClick={() => router.back()}
          className="mb-6 flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600 transition"
        >
          ← Back
        </button>

        <h1 className="text-3xl font-bold text-gray-800 text-center mb-8">
          Admin Report Dashboard
        </h1>

        {error && <p className="text-red-600 mb-4">{error}</p>}
        {success && <p className="text-green-600 mb-4">{success}</p>}

        {loading ? (
          <p className="text-center text-gray-500">Loading reports...</p>
        ) : reports.length === 0 ? (
          <p className="text-center text-gray-500">No reports available.</p>
        ) : (
          <div className="space-y-6">
            {reports.map((r) => (
              <div
                key={r.id}
                className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-semibold text-gray-800">{r.title}</h3>
                  <span
                    className={`text-xs px-3 py-1 rounded-full font-medium ${statusColor(
                      r.status || "Pending"
                    )}`}
                  >
                    {r.status || "Pending"}
                  </span>
                </div>
                <p className="text-gray-700 mb-4">{r.description}</p>
                <div className="flex justify-between text-sm text-gray-500 mb-4">
                  <span>📍 {r.location}</span>
                  <span>By {r.username}</span>
                  {r.created_at && <span>{new Date(r.created_at).toLocaleString()}</span>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
