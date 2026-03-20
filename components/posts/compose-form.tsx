"use client";

import { useState } from "react";

const PLATFORMS = [
  { id: "x", name: "X (Twitter)", icon: "🐦", limit: 280 },
  { id: "instagram", name: "Instagram", icon: "📸", limit: 2200 },
  { id: "facebook", name: "Facebook", icon: "📘", limit: 63206 },
  { id: "linkedin", name: "LinkedIn", icon: "💼", limit: 3000 },
  { id: "youtube", name: "YouTube", icon: "🎬", limit: 5000 },
];

const TONES = ["professional", "casual", "witty", "educational"];

export default function ComposeForm() {
  const [prompt, setPrompt] = useState("");
  const [platform, setPlatform] = useState("x");
  const [tone, setTone] = useState("casual");
  const [generated, setGenerated] = useState("");
  const [loading, setLoading] = useState(false);
  const [scheduledAt, setScheduledAt] = useState("");

  const selectedPlatform = PLATFORMS.find((p) => p.id === platform);

  async function generatePost() {
    if (!prompt.trim()) return;
    setLoading(true);
    setGenerated("");

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, platform, tone }),
      });
      const data = await res.json();
      setGenerated(data.content || "Generation failed");
    } catch {
      setGenerated("Error generating content");
    } finally {
      setLoading(false);
    }
  }

  async function submitPost() {
    if (!generated.trim()) return;

    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: generated,
          platform,
          scheduledAt: scheduledAt || null,
        }),
      });
      if (res.ok) {
        alert("Post saved!");
        setGenerated("");
        setPrompt("");
      }
    } catch {
      alert("Failed to save post");
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">✏️ Compose Post</h1>

      {/* Platform Selector */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Platform</label>
        <div className="flex gap-2">
          {PLATFORMS.map((p) => (
            <button
              key={p.id}
              onClick={() => setPlatform(p.id)}
              className={`px-4 py-2 rounded-lg border text-sm font-medium transition ${
                platform === p.id
                  ? "border-blue-500 bg-blue-50 text-blue-700"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              {p.icon} {p.name}
            </button>
          ))}
        </div>
      </div>

      {/* Tone Selector */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Tone</label>
        <div className="flex gap-2">
          {TONES.map((t) => (
            <button
              key={t}
              onClick={() => setTone(t)}
              className={`px-3 py-1 rounded-full border text-sm capitalize transition ${
                tone === t
                  ? "border-blue-500 bg-blue-50 text-blue-700"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* AI Prompt */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">
          What do you want to post about?
        </label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., Write about the latest AI tools for productivity..."
          className="w-full border rounded-lg px-4 py-3 h-24 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={generatePost}
          disabled={loading || !prompt.trim()}
          className="mt-2 bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 transition"
        >
          {loading ? "🤖 Generating..." : "🤖 Generate with AI"}
        </button>
      </div>

      {/* Generated Content */}
      {generated && (
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">
            Generated Content ({generated.length}/{selectedPlatform?.limit})
          </label>
          <textarea
            value={generated}
            onChange={(e) => setGenerated(e.target.value)}
            className="w-full border rounded-lg px-4 py-3 h-40 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {generated.length > (selectedPlatform?.limit || 99999) && (
            <p className="text-red-500 text-sm mt-1">
              ⚠️ Content exceeds platform limit
            </p>
          )}
        </div>
      )}

      {/* Schedule */}
      {generated && (
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">
            Schedule (optional)
          </label>
          <input
            type="datetime-local"
            value={scheduledAt}
            onChange={(e) => setScheduledAt(e.target.value)}
            className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      )}

      {/* Actions */}
      {generated && (
        <div className="flex gap-3">
          <button
            onClick={submitPost}
            className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition"
          >
            {scheduledAt ? "📅 Schedule Post" : "📝 Save as Draft"}
          </button>
          <button
            onClick={() => setGenerated("")}
            className="border border-gray-300 px-6 py-2 rounded-lg font-medium hover:bg-gray-50 transition"
          >
            🗑️ Discard
          </button>
        </div>
      )}
    </div>
  );
}
