"use client";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [user, setUser] = useState<{ username?: string; email?: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("/api/me", { credentials: "include" }); 
        if (res.ok) {
          const data = await res.json();
          setUser(data);
        } else {
          console.error("Failed to fetch user:", await res.json());
        }
      } catch (err) {
        console.error("Error fetching user:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  if (loading) return <p>Loading user info...</p>;

  return (
    <nav className="p-4 bg-green-800 text-white">
      {user ? (
        <p>Welcome, {user.username} ({user.email})</p>
      ) : (
        <p>Not logged in</p>
      )}
    </nav>
  );
}
