"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { verifyAdminPassword } from "@/app/actions/adminActions";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await verifyAdminPassword(password);
    setLoading(false);

    if (res.success) {
      router.refresh();
    } else {
      setError(res.error || "Incorrect admin password");
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-surface-container-lowest rounded-3xl p-8 border border-surface-container-high shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3">
            <span className="material-symbols-outlined text-[28px]">lock</span>
          </div>
          <h2 className="font-headline-lg text-[24px] font-bold text-primary">Store & Admin Console</h2>
          <p className="text-[13px] text-on-surface-variant">
            Enter your admin master key to manage SKU stock, fulfill orders, and configure formulations.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-[12px] font-semibold text-primary mb-1">
              Admin Password (ADMIN_PASSWORD)
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password (default: botanical2025)"
              className="w-full px-4 py-2.5 bg-surface-container-low rounded-xl text-[14px] border border-surface-container-high focus:outline-none focus:border-primary"
            />
          </div>

          {error && <p className="text-rose-700 text-[12px] font-medium">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 rounded-full bg-primary text-on-primary font-semibold text-[13px] hover:bg-primary-container transition-all shadow-sm"
          >
            {loading ? "Authenticating..." : "Unlock Store Console"}
          </button>
        </form>

        <p className="text-center text-[11px] text-outline">
          Default development password: <code className="bg-surface-container-low px-1.5 py-0.5 rounded text-primary">botanical2025</code>
        </p>
      </div>
    </div>
  );
}
