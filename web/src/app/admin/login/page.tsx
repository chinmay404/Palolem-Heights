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
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        // A wrong password comes back as 400; anything without a status is
        // the database being unreachable (paused or deleted project).
        setError(
          error.status && error.status < 500
            ? "Wrong email or password."
            : "Can't reach the booking database right now. Check that the Supabase project is running.",
        );
        setBusy(false);
        return;
      }
    } catch {
      setError(
        "Can't reach the booking database right now. Check that the Supabase project is running.",
      );
      setBusy(false);
      return;
    }
    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg px-5">
      <div className="w-full max-w-sm">
        <p className="text-center font-display text-sm uppercase tracking-[0.22em] text-ink">
          Palolem Heights
        </p>
        <p className="label-caps mt-2 text-center text-muted">Owner sign-in</p>

        {!isSupabaseConfigured ? (
          <p className="mt-10 rounded-[2px] border border-hairline bg-surface px-4 py-3 text-sm text-ink">
            Supabase isn&apos;t configured yet. Follow{" "}
            <code>docs/06-deployment-runbook.md</code> to set env vars, then
            reload.
          </p>
        ) : (
          <form
            onSubmit={onSubmit}
            className="mt-10 space-y-5 rounded-[2px] border border-hairline p-6 sm:p-8"
          >
            <label className="block">
              <span className="label-caps block text-muted">Email</span>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username"
                className="field mt-2"
              />
            </label>
            <label className="block">
              <span className="label-caps block text-muted">Password</span>
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                className="field mt-2"
              />
            </label>
            {error && (
              <p role="alert" className="text-sm text-danger">
                {error}
              </p>
            )}
            <button type="submit" disabled={busy} className="btn btn-solid w-full">
              {busy ? "Signing in…" : "Sign in"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
