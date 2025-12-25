"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
interface Alert {
  id: number;
  title: string;
  message: string;
}

export default function AlertPage() {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch alerts
  const fetchAlerts = async () => {
    try {
      const res = await fetch("/api/updates", { cache: "no-store" });
      const data = await res.json();

      if (Array.isArray(data)) {
        setAlerts(data);
      } else {
        console.error("Unexpected API response:", data);
        setAlerts([]);
      }
    } catch (err) {
      console.error("Failed to fetch alerts:", err);
      setAlerts([]);
    }
  };

  // Load alerts on page load
  useEffect(() => {
    fetchAlerts();
  }, []);

  // Submit new alert
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!title || !message) {
      setError("Both title and message are required.");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("/api/updates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, message }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send alert");

      setSuccess("Alert sent successfully!");
      setTitle("");
      setMessage("");

      // Refresh alerts
      fetchAlerts();
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 space-y-8">
     {/* BACK BUTTON */}
<Link
  href="/admin"
  className="flex items-center gap-2  px-4 py-2 rounded-2xl "
>
  ← Back
</Link>
      

      {/* FORM */}
      <div className="bg-white shadow-md rounded-xl p-8">
        <h2 className="text-2xl font-bold mb-4">Send Community Alert</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Title"
            className="w-full border rounded-lg px-4 py-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Message"
            className="w-full border rounded-lg px-4 py-2 h-32"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button
            disabled={loading}
            className="w-full bg-green-900 text-white py-3 rounded-lg hover:bg-green-800 transition"
          >
            {loading ? "Sending..." : "Send Alert"}
          </button>

          {success && <p className="text-green-600">{success}</p>}
          {error && <p className="text-red-600">{error}</p>}
        </form>
      </div>

      {/* SAVED ALERTS */}
      <div className="bg-white shadow-md rounded-xl p-8">
        <h3 className="text-xl font-bold mb-4">Saved Alerts</h3>

        {alerts.length === 0 ? (
          <p className="text-gray-500">No alerts yet.</p>
        ) : (
          <div className="space-y-4">
            {Array.isArray(alerts) &&
              alerts.map((alert) => (
                <div
                  key={alert.id}
                  className="border rounded-lg p-4 bg-gray-50"
                >
                  <h4 className="font-semibold">{alert.title}</h4>
                  <p className="text-gray-700">{alert.message}</p>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}
