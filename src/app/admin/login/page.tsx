import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = { title: "Sign in" };

async function Form({ searchParams }: { searchParams: PageProps<"/admin/login">["searchParams"] }) {
  const sp = await searchParams;
  const next = typeof sp.next === "string" ? sp.next : "/admin";
  return <LoginForm next={next} />;
}

export default function LoginPage({ searchParams }: PageProps<"/admin/login">) {
  return (
    <main id="main" className="grid min-h-dvh place-items-center px-5">
      <div className="w-full max-w-sm">
        <p className="eyebrow">
          <span className="text-accent">Admin</span> — Restricted
        </p>
        <h1 className="mt-4 mb-10 font-display text-5xl text-ink">Sign in</h1>
        <Suspense fallback={<div className="h-64" />}>
          <Form searchParams={searchParams} />
        </Suspense>
        <Link href="/" className="mt-10 inline-block font-mono text-xs text-muted hover:text-ink">
          ← Back to site
        </Link>
      </div>
    </main>
  );
}
