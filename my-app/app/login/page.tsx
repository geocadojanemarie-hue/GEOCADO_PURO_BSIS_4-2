"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed");
        return;
      }

      // Redirect based on user_type
      if (data.user.user_type === "admin") {
        router.push("/admin");
      } else {
        router.push("/dashboard_user");
      }
    } catch (err) {
      console.error(err);
      setError("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto mt-20 p-8 bg-white rounded shadow"
    >
      <h2 className="text-2xl font-bold mb-6">Login</h2>

      {error && <p className="mb-4 text-red-600">{error}</p>}

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
        className="w-full mb-4 p-2 border rounded"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        className="w-full mb-6 p-2 border rounded"
      />

   <div className="flex gap-[10px]">
  <button
    type="submit"
    disabled={loading}
    className="w-full bg-green-900 text-white py-2 rounded"
  >
    {loading ? "Logging in..." : "Login"}
  </button>

  <Link
    href="/"
    className="w-full bg-gray-500 text-white py-2 rounded flex items-center justify-center"
  >
    Back
  </Link>
</div>

    </form>
  );
}
