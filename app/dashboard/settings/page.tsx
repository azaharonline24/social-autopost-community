"use client";

import { useState } from "react";

export default function SettingsPage() {
  const [aiProvider, setAiProvider] = useState("openai");
  const [ollamaUrl, setOllamaUrl] = useState("http://localhost:11434");
  const [ollamaModel, setOllamaModel] = useState("llama3.1:8b");
  const [timezone, setTimezone] = useState("UTC");

  return (
    <div className="p-8 max-w-3xl">
      <h1 className="text-3xl font-bold mb-8">⚙️ Settings</h1>

      {/* AI Provider */}
      <div className="border rounded-lg p-6 bg-white mb-6">
        <h2 className="font-semibold mb-4">🤖 AI Provider</h2>
        <div className="space-y-3">
          {[
            { id: "openai", label: "OpenAI (GPT-4o-mini)", desc: "Best quality" },
            { id: "anthropic", label: "Anthropic (Claude)", desc: "Professional" },
            { id: "google", label: "Google (Gemini Flash)", desc: "Budget-friendly" },
            { id: "groq", label: "Groq (Llama 3.1)", desc: "Fastest" },
            { id: "ollama", label: "Ollama (Local)", desc: "Free & private" },
          ].map((provider) => (
            <label
              key={provider.id}
              className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition ${
                aiProvider === provider.id
                  ? "border-blue-500 bg-blue-50"
                  : "hover:border-gray-300"
              }`}
            >
              <input
                type="radio"
                name="aiProvider"
                value={provider.id}
                checked={aiProvider === provider.id}
                onChange={(e) => setAiProvider(e.target.value)}
              />
              <div>
                <p className="font-medium text-sm">{provider.label}</p>
                <p className="text-xs text-gray-500">{provider.desc}</p>
              </div>
            </label>
          ))}
        </div>

        {aiProvider === "ollama" && (
          <div className="mt-4 space-y-3 p-4 bg-gray-50 rounded-lg">
            <div>
              <label className="block text-sm font-medium mb-1">Ollama URL</label>
              <input
                type="text"
                value={ollamaUrl}
                onChange={(e) => setOllamaUrl(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Model</label>
              <select
                value={ollamaModel}
                onChange={(e) => setOllamaModel(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              >
                <option value="llama3.1:8b">Llama 3.1 8B (Recommended)</option>
                <option value="llama3.1:70b">Llama 3.1 70B (Best quality)</option>
                <option value="mistral:7b">Mistral 7B</option>
                <option value="phi3:mini">Phi-3 Mini (Lightest)</option>
                <option value="qwen2.5:7b">Qwen 2.5 7B (Multilingual)</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Timezone */}
      <div className="border rounded-lg p-6 bg-white mb-6">
        <h2 className="font-semibold mb-4">🕐 Timezone & Schedule</h2>
        <div>
          <label className="block text-sm font-medium mb-1">Timezone</label>
          <select
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
          >
            <option value="UTC">UTC</option>
            <option value="America/New_York">Eastern (US)</option>
            <option value="America/Chicago">Central (US)</option>
            <option value="America/Los_Angeles">Pacific (US)</option>
            <option value="Europe/London">London (UK)</option>
            <option value="Europe/Berlin">Berlin (EU)</option>
            <option value="Asia/Dubai">Dubai</option>
            <option value="Asia/Kolkata">India</option>
            <option value="Asia/Shanghai">China</option>
            <option value="Asia/Tokyo">Japan</option>
          </select>
        </div>
      </div>

      {/* API Keys */}
      <div className="border rounded-lg p-6 bg-white mb-6">
        <h2 className="font-semibold mb-4">🔑 API Keys</h2>
        <p className="text-sm text-gray-500 mb-4">
          Add your API keys in the .env file on your server. They are never
          exposed to the frontend.
        </p>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between p-2 bg-gray-50 rounded">
            <span>OpenAI</span>
            <span className="text-gray-400">Set in .env</span>
          </div>
          <div className="flex justify-between p-2 bg-gray-50 rounded">
            <span>Anthropic</span>
            <span className="text-gray-400">Set in .env</span>
          </div>
          <div className="flex justify-between p-2 bg-gray-50 rounded">
            <span>Google AI</span>
            <span className="text-gray-400">Set in .env</span>
          </div>
          <div className="flex justify-between p-2 bg-gray-50 rounded">
            <span>Groq</span>
            <span className="text-gray-400">Set in .env</span>
          </div>
        </div>
      </div>

      {/* Premium CTA */}
      <div className="border-2 border-dashed border-blue-200 rounded-lg p-6 bg-blue-50 mb-6">
        <h2 className="font-semibold mb-2">💎 Want More Features?</h2>
        <p className="text-sm text-gray-600 mb-3">
          Growth automation, AI analytics, competitor monitoring, and more are
          available in Social Autopost Premium.
        </p>
        <a
          href="https://github.com/azaharonline24/social-autopost"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition"
        >
          View Premium →
        </a>
      </div>

      {/* Save */}
      <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
        💾 Save Settings
      </button>
    </div>
  );
}
