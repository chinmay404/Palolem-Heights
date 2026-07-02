import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/env";
import { signOut } from "@/lib/admin/actions";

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
    <div className="min-h-screen bg-bg-day text-ink-day">
      <header className="border-b border-hairline-day">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Link href="/admin" className="font-display text-lg">
            Palolem<span className="text-accent-deep"> Heights</span>{" "}
            <span className="ml-1 text-xs font-sans text-muted-day">admin</span>
          </Link>
          <div className="flex items-center gap-5 text-sm">
            <Link href="/" className="nav-link text-muted-day">
              View site
            </Link>
            <form action={signOut}>
              <button className="nav-link text-muted-day" type="submit">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-8">
        {adminRow ? (
          children
        ) : (
          <div className="rounded-xl border border-danger/40 bg-danger/10 px-5 py-4 text-sm">
            <p className="font-semibold">
              This account isn't an admin yet.
            </p>
            <p className="mt-1 text-muted-day">
              Run the admin grant SQL from docs/06-deployment-runbook.md for{" "}
              <strong>{user.email}</strong>, then reload.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
