"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminResourcePage() {
  const router = useRouter();
  const [resources, setResources] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Article");
  const [author, setAuthor] = useState("");

  const fetchResources = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/resources");
      const data = await res.json();
      setResources(data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch resources");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResources();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/resources", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content, category, author }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create resource");

      setSuccess("Resource added successfully!");
      setTitle("");
      setContent("");
      setAuthor("");
      setCategory("Article");
      fetchResources();

      setTimeout(() => setSuccess(""), 3000);
    } catch (err: any) {
      console.error(err);
      setError(err.message);
      setTimeout(() => setError(""), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-4xl mx-auto">

        {/* BACK BUTTON */}
        <button
          onClick={() => router.back()}
          className="mb-6 flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600 transition"
        >
          ← Back
        </button>

        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Educational Resource Hub</h1>

        {error && <p className="text-red-600 mb-4">{error}</p>}
        {success && <p className="text-green-600 mb-4">{success}</p>}

        {/* FORM */}
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md mb-8">
          <div className="mb-4">
            <label className="block font-medium mb-1">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block font-medium mb-1">Content</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={4}
              required
            />
          </div>

          <div className="mb-4">
            <label className="block font-medium mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>Article</option>
              <option>Guideline</option>
              <option>Campaign</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block font-medium mb-1">Author</label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
          >
            Add Resource
          </button>
        </form>

        {/* LIST OF RESOURCES */}
        {loading ? (
          <p className="text-gray-500 text-center">Loading resources...</p>
        ) : resources.length === 0 ? (
          <p className="text-gray-500 text-center">No resources yet.</p>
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
      </div>
    </div>
  );
}
