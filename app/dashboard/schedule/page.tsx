"use client";

import { useEffect, useState } from "react";

interface Post {
  id: string;
  content: string;
  platform: string;
  status: string;
  scheduledAt: string | null;
  publishedAt: string | null;
  createdAt: string;
}

const STATUS_COLORS: Record<string, string> = {
  DRAFT: "bg-gray-100 text-gray-700",
  SCHEDULED: "bg-blue-100 text-blue-700",
  PUBLISHING: "bg-yellow-100 text-yellow-700",
  PUBLISHED: "bg-green-100 text-green-700",
  FAILED: "bg-red-100 text-red-700",
  CANCELLED: "bg-gray-100 text-gray-500",
};

export default function SchedulePage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/posts")
      .then((r) => r.json())
      .then((data) => {
        setPosts(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">📅 Schedule</h1>

      {loading ? (
        <p className="text-gray-500">Loading posts...</p>
      ) : posts.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p className="text-4xl mb-4">📭</p>
          <p>No posts yet. Go to Compose to create your first post!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <div
              key={post.id}
              className="border rounded-lg p-4 bg-white hover:shadow-sm transition"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg">
                      {post.platform === "x" && "🐦"}
                      {post.platform === "instagram" && "📸"}
                      {post.platform === "facebook" && "📘"}
                      {post.platform === "linkedin" && "💼"}
                      {post.platform === "youtube" && "🎬"}
                    </span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        STATUS_COLORS[post.status] || "bg-gray-100"
                      }`}
                    >
                      {post.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-800 line-clamp-2">
                    {post.content}
                  </p>
                  <p className="text-xs text-gray-400 mt-2">
                    {post.scheduledAt
                      ? `Scheduled: ${new Date(post.scheduledAt).toLocaleString()}`
                      : `Created: ${new Date(post.createdAt).toLocaleString()}`}
                  </p>
                </div>
                <div className="flex gap-2 ml-4">
                  {post.status === "DRAFT" && (
                    <button className="text-xs text-blue-600 hover:underline">
                      Schedule
                    </button>
                  )}
                  {post.status === "SCHEDULED" && (
                    <button className="text-xs text-red-600 hover:underline">
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
