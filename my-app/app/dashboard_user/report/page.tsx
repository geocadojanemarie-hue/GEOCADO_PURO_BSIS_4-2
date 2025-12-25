"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";



export default function ReportPage() {
  const router = useRouter();

  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [username, setUsername] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    fetch("/api/reports")
      .then((res) => res.json())
      .then(setReports)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!username || !title || !description || !location) {
      setError("All fields are required.");
      return;
    }

    const res = await fetch("/api/reports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username,
        title,
        description,
        location,
        status: "Pending", 
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Something went wrong");
      return;
    }

    setReports([data, ...reports]);
    setUsername("");
    setTitle("");
    setDescription("");
    setLocation("");
    setSuccess("Report submitted successfully.");
  };

  const statusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-700";
      case "Resolved":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-5xl mx-auto">

        {/* BACK */}
        <button
          onClick={() => router.back()}
          className="mb-6 text-sm font-medium text-gray-600 hover:text-blue-600"
        >
          ← Back
        </button>

        <h1 className="text-3xl font-bold text-center mb-10">
          Community Incident Reports
        </h1>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white border rounded-xl shadow-sm p-8 mb-12"
        >
          <h2 className="text-xl font-semibold mb-6">Submit New Report</h2>

          <div className="grid md:grid-cols-2 gap-5 mb-5">
            <input
              className="border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <input
              className="border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          <input
            className="border rounded-lg px-4 py-3 w-full mb-5 focus:ring-2 focus:ring-blue-500"
            placeholder="Report Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className="border rounded-lg px-4 py-3 w-full mb-6 h-32 focus:ring-2 focus:ring-blue-500"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
            Submit Report
          </button>

          {error && <p className="text-red-600 mt-4">{error}</p>}
          {success && <p className="text-green-600 mt-4">{success}</p>}
        </form>

        {/* REPORT LIST */}
        <div className="space-y-5">
          {loading ? (
            <p className="text-center text-gray-500">Loading reports...</p>
          ) : reports.length === 0 ? (
            <p className="text-center text-gray-500">No reports available.</p>
          ) : (
            reports.map((r) => (
              <div
                key={r.id}
                className="bg-white border rounded-lg p-6 hover:shadow-md transition"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold">{r.title}</h3>
                  <span
                    className={`text-xs px-3 py-1 rounded-full ${statusColor(
                      r.status
                    )}`}
                  >
                    {r.status || "Pending"}
                  </span>
                </div>

                <p className="text-gray-700 mb-3">{r.description}</p>

                <div className="flex justify-between text-sm text-gray-500">
                  <span>📍 {r.location}</span>
                  <span>By {r.username}</span>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
