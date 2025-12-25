"use client";

import { useEffect, useState } from "react";
import { FiCheckCircle, FiInfo, FiAlertTriangle, FiXCircle, FiX, FiArrowLeft } from "react-icons/fi";

export default function SavedAlerts() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAlerts = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch("/api/user_update");
      if (!res.ok) throw new Error("Failed to fetch alerts");

      const data = await res.json();
      setAlerts(data.alerts || []);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAlerts();
  }, []);

  const alertConfig = {
    success: {
      bg: "bg-green-50",
      border: "border-green-400",
      text: "text-green-800",
      icon: <FiCheckCircle className="w-5 h-5 mr-3" />,
    },
    warning: {
      bg: "bg-yellow-50",
      border: "border-yellow-400",
      text: "text-yellow-800",
      icon: <FiAlertTriangle className="w-5 h-5 mr-3" />,
    },
    error: {
      bg: "bg-red-50",
      border: "border-red-400",
      text: "text-red-800",
      icon: <FiXCircle className="w-5 h-5 mr-3" />,
    },
    info: {
      bg: "bg-blue-50",
      border: "border-blue-400",
      text: "text-blue-800",
      icon: <FiInfo className="w-5 h-5 mr-3" />,
    },
  };

  const dismissAlert = (id) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  const handleBack = () => {
    // Go back to the previous page
    window.history.back();
  };

  return (
    <div className="max-w-xl mx-auto mt-10">
      {/* Back Button */}
      <button
        onClick={handleBack}
        className="flex items-center mb-4 text-gray-600 hover:text-gray-800 font-medium transition"
      >
        <FiArrowLeft className="w-5 h-5 mr-2" />
        Back
      </button>

      <h3 className="text-3xl font-bold mb-6 text-gray-800">Saved Alerts</h3>

      {loading && <p className="text-gray-500">Loading alerts...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && !error && (
        <>
          {alerts.length === 0 ? (
            <p className="text-gray-500">No alerts yet.</p>
          ) : (
            <div className="space-y-4">
              {alerts.map((alert) => {
                const type = alert.type || "info";
                const style = alertConfig[type];

                return (
                  <div
                    key={alert.id}
                    className={`flex justify-between items-start p-4 border-l-4 rounded-xl shadow-md ${style.bg} ${style.border} transition transform hover:-translate-y-1 hover:shadow-xl`}
                  >
                    <div className="flex items-start">
                      {style.icon}
                      <div>
                        <h4 className={`font-semibold text-lg ${style.text}`}>{alert.title}</h4>
                        <p className="mt-1 text-gray-700">{alert.message}</p>
                        {alert.date && (
                          <span className="mt-1 text-xs text-gray-400">{alert.date}</span>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => dismissAlert(alert.id)}
                      className="ml-4 text-gray-400 hover:text-gray-600 transition transform hover:scale-110"
                    >
                      <FiX className="w-5 h-5" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
