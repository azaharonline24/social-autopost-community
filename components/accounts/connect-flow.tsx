"use client";

import { useState } from "react";
import { useToast } from "@/components/ui/toast";

interface ConnectFlowProps {
  platform: string;
  onComplete: () => void;
  onCancel: () => void;
}

export default function ConnectFlow({
  platform,
  onComplete,
  onCancel,
}: ConnectFlowProps) {
  const [step, setStep] = useState<"instructions" | "cookies" | "testing">(
    "instructions"
  );
  const [cookies, setCookies] = useState("");
  const [username, setUsername] = useState("");
  const { showToast } = useToast();

  async function handleSubmit() {
    if (!cookies.trim() || !username.trim()) {
      showToast("Please fill in all fields", "error");
      return;
    }

    setStep("testing");

    try {
      // Save session to engine
      const engineRes = await fetch("/api/engine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "session/save",
          data: {
            platform,
            username,
            cookies,
          },
        }),
      });

      if (!engineRes.ok) throw new Error("Failed to save session");

      // Save account to database
      const accountRes = await fetch("/api/accounts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          platform,
          username,
          cookies: JSON.parse(cookies),
        }),
      });

      if (!accountRes.ok) throw new Error("Failed to save account");

      showToast(`${platform} account connected!`, "success");
      onComplete();
    } catch {
      showToast("Connection failed. Check your cookies.", "error");
      setStep("cookies");
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 max-w-lg w-full mx-4">
        <h2 className="text-xl font-bold mb-4">
          Connect {platform.charAt(0).toUpperCase() + platform.slice(1)}
        </h2>

        {step === "instructions" && (
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm">
              <p className="font-medium mb-2">📋 How to get your session cookies:</p>
              <ol className="list-decimal list-inside space-y-1 text-gray-700">
                <li>
                  Open <strong>{platform}</strong> in your browser and log in
                </li>
                <li>
                  Open Developer Tools (F12 → Application → Cookies)
                </li>
                <li>
                  Or use a cookie export extension (recommended)
                </li>
                <li>Paste the cookies JSON below</li>
              </ol>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-xs text-yellow-800">
              ⚠️ Your cookies are encrypted with AES-256 before storage. We never
              see your password.
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep("cookies")}
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
              >
                I have my cookies →
              </button>
              <button
                onClick={onCancel}
                className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {step === "cookies" && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={`your_${platform}_username`}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Session Cookies (JSON)
              </label>
              <textarea
                value={cookies}
                onChange={(e) => setCookies(e.target.value)}
                placeholder='[{"name":"session","value":"xxx","domain":".x.com"}]'
                className="w-full border rounded-lg px-3 py-2 h-32 text-xs font-mono resize-none"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleSubmit}
                disabled={!cookies.trim() || !username.trim()}
                className="flex-1 bg-green-600 text-white py-2 rounded-lg font-medium hover:bg-green-700 disabled:opacity-50 transition"
              >
                🔐 Save & Connect
              </button>
              <button
                onClick={() => setStep("instructions")}
                className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition"
              >
                ← Back
              </button>
            </div>
          </div>
        )}

        {step === "testing" && (
          <div className="text-center py-8">
            <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4" />
            <p className="text-gray-600">Testing connection...</p>
          </div>
        )}
      </div>
    </div>
  );
}
