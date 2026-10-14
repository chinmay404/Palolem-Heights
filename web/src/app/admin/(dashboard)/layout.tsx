import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/env";
import { signOut } from "@/lib/admin/actions";
import { AdminNav } from "@/components/admin/AdminNav";

export const metadata = { title: "Admin", robots: { index: false } };

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!isSupabaseConfigured) redirect("/admin/login");

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const { data: adminRow } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  return (
    <div className="min-h-screen bg-bg text-ink">
      <header className="border-b border-hairline">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 pt-5 sm:px-8">
          <Link href="/admin" className="font-display text-sm tracking-[0.22em] uppercase">
            Palolem Heights
            <span className="label-caps ml-3 tracking-[0.16em] text-muted">Owner</span>
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/" className="label-caps nav-link text-muted">
              View site
            </Link>
            <form action={signOut}>
              <button className="label-caps nav-link text-muted" type="submit">
                Sign out
              </button>
            </form>
          </div>
        </div>
        <div className="mx-auto mt-3 max-w-5xl px-5 sm:px-8">
          <AdminNav />
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        {adminRow ? (
          children
        ) : (
          <div className="rounded-[2px] border border-danger/40 px-5 py-4 text-sm">
            <p className="font-medium">This account isn&apos;t an admin yet.</p>
            <p className="mt-1 text-muted">
              Run the admin grant SQL from docs/06-deployment-runbook.md for{" "}
              <strong className="text-ink">{user.email}</strong>, then reload.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
