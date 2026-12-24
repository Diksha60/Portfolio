import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { ExternalLink, LogOut } from "lucide-react";
import { logout } from "@/actions/admin/auth";
import { getCurrentAdmin } from "@/lib/auth";
import { AdminNav } from "@/components/admin/AdminNav";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

/** Admin is personal and always dynamic: blocking navigation is intended. */
export const instant = false;

async function AdminIdentity() {
  const admin = await getCurrentAdmin();
  return <p className="truncate font-mono text-xs text-muted">{admin?.username}</p>;
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="lg:grid lg:min-h-dvh lg:grid-cols-[240px_1fr]">
      <aside className="border-b border-rule bg-surface/50 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:border-r lg:border-b-0">
        <div className="flex items-center justify-between px-5 py-4 lg:py-6">
          <Link href="/admin" className="font-display text-xl text-ink">
            Admin<span className="text-accent">.</span>
          </Link>
          <ThemeToggle />
        </div>
        <nav aria-label="Admin" className="px-3 pb-3 lg:flex-1 lg:overflow-y-auto">
          <AdminNav />
        </nav>
        <div className="hidden space-y-3 border-t border-rule px-5 py-5 lg:block">
          <Suspense fallback={<p className="h-4" />}>
            <AdminIdentity />
          </Suspense>
          <div className="flex items-center justify-between text-xs">
            <Link href="/" target="_blank" className="inline-flex items-center gap-1 text-muted hover:text-ink">
              View site <ExternalLink aria-hidden className="size-3" />
            </Link>
            <form action={logout}>
              <button type="submit" className="inline-flex items-center gap-1 text-muted hover:text-accent">
                <LogOut aria-hidden className="size-3" /> Sign out
              </button>
            </form>
          </div>
        </div>
      </aside>
      <div className="min-w-0">
        <main id="main" className="px-5 py-8 sm:px-8 lg:py-10">
          {children}
        </main>
        <form action={logout} className="border-t border-rule px-5 py-4 lg:hidden">
          <button type="submit" className="text-xs text-muted hover:text-accent">
            Sign out
          </button>
        </form>
      </div>
    </div>
  );
}
