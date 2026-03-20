"use client";

import { useEffect, useState } from "react";

interface Account {
  id: string;
  platform: string;
  username: string;
  displayName: string | null;
  isActive: boolean;
  followers: number;
  createdAt: string;
}

const PLATFORMS = [
  { id: "x", name: "X (Twitter)", icon: "🐦", color: "bg-black text-white" },
  { id: "instagram", name: "Instagram", icon: "📸", color: "bg-gradient-to-r from-purple-500 to-pink-500 text-white" },
  { id: "facebook", name: "Facebook", icon: "📘", color: "bg-blue-600 text-white" },
  { id: "linkedin", name: "LinkedIn", icon: "💼", color: "bg-blue-700 text-white" },
  { id: "youtube", name: "YouTube", icon: "🎬", color: "bg-red-600 text-white" },
];

export default function AccountsPage() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);
  const [connecting, setConnecting] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/accounts")
      .then((r) => r.json())
      .then((data) => {
        setAccounts(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  async function connectPlatform(platformId: string) {
    setConnecting(platformId);
    // TODO: Open Camoufox session for user to log in
    // For now, show a placeholder
    alert(`Connection flow for ${platformId} — coming soon!`);
    setConnecting(null);
  }

  const connectedPlatforms = new Set(accounts.map((a) => a.platform));

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">📱 Connected Accounts</h1>

      {/* Connected Accounts */}
      {accounts.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Active Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accounts.map((account) => {
              const platform = PLATFORMS.find((p) => p.id === account.platform);
              return (
                <div
                  key={account.id}
                  className="border rounded-lg p-4 bg-white hover:shadow-sm transition"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{platform?.icon}</span>
                    <div>
                      <p className="font-medium">{account.displayName || account.username}</p>
                      <p className="text-sm text-gray-500">@{account.username}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">
                      {account.followers.toLocaleString()} followers
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs ${
                        account.isActive
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {account.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Add New Account */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Connect a Platform</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {PLATFORMS.map((platform) => {
            const isConnected = connectedPlatforms.has(platform.id);
            return (
              <button
                key={platform.id}
                onClick={() => !isConnected && connectPlatform(platform.id)}
                disabled={isConnected || connecting === platform.id}
                className={`border rounded-lg p-6 text-center transition ${
                  isConnected
                    ? "bg-gray-50 border-gray-200 cursor-default"
                    : "bg-white hover:shadow-md hover:border-blue-300 cursor-pointer"
                }`}
              >
                <div className="text-4xl mb-2">{platform.icon}</div>
                <p className="font-medium text-sm">{platform.name}</p>
                {isConnected ? (
                  <p className="text-xs text-green-600 mt-1">✅ Connected</p>
                ) : connecting === platform.id ? (
                  <p className="text-xs text-blue-600 mt-1">Connecting...</p>
                ) : (
                  <p className="text-xs text-gray-500 mt-1">Click to connect</p>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {loading && <p className="text-gray-500 mt-4">Loading accounts...</p>}
    </div>
  );
}
