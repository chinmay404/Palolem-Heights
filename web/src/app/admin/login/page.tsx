"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/env";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      setError("Wrong email or password.");
      setBusy(false);
      return;
    }
    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg-day px-5">
      <div className="w-full max-w-sm">
        <p className="text-center font-display text-2xl text-ink-day">
          Palolem<span className="text-accent-deep"> Heights</span>
        </p>
        <p className="mt-1 text-center text-sm text-muted-day">
          Owner dashboard
        </p>

        {!isSupabaseConfigured ? (
          <p className="mt-8 rounded-xl border border-hairline-day bg-surface-day px-4 py-3 text-sm text-ink-day">
            Supabase isn't configured yet. Follow{" "}
            <code>docs/06-deployment-runbook.md</code> to set env vars, then
            reload.
          </p>
        ) : (
          <form onSubmit={onSubmit} className="mt-8 space-y-4">
            <label className="block text-sm">
              <span className="text-muted-day">Email</span>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username"
                className="mt-1.5 w-full rounded-xl border border-hairline-day bg-transparent px-4 py-3 text-ink-day outline-none focus:border-primary-deep"
              />
            </label>
            <label className="block text-sm">
              <span className="text-muted-day">Password</span>
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                className="mt-1.5 w-full rounded-xl border border-hairline-day bg-transparent px-4 py-3 text-ink-day outline-none focus:border-primary-deep"
              />
            </label>
            {error && (
              <p role="alert" className="text-sm text-danger">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-full bg-primary px-6 py-3.5 font-semibold text-ink transition-colors hover:bg-primary-deep disabled:opacity-50"
            >
              {busy ? "Signing in…" : "Sign in"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
