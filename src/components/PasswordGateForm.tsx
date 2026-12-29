"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

export default function PasswordGateForm({
  slug,
  authPath,
  redirectPath,
}: {
  slug: string;
  /** Defaults to the room auth endpoint; pass a slate's to reuse this same form there. */
  authPath?: string;
  /** Where to send the browser once the password is accepted. Defaults to the room. */
  redirectPath?: string;
}) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    startTransition(async () => {
      try {
        const res = await fetch(authPath ?? `/api/room/${slug}/auth`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ password }),
        });
        const data = await res.json().catch(() => ({}));

        if (!res.ok) {
          setError(data.error || "Something went wrong. Try again.");
          return;
        }

        router.push(redirectPath ?? `/${slug}/room`);
        router.refresh();
      } catch {
        setError("Network error. Try again.");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-xs">
      <label htmlFor="password" className="label-caps mb-2 block text-muted">
        Enter password
      </label>
      {/*
        Both the input and button below set outline-none intentionally:
        this is one rounded-full compound control, and the app-wide
        themed :focus-visible ring (globals.css) would draw a sharp
        rectangle poking out past the pill's curved edge on either
        sub-control. The existing focus-within:border-accent on this
        wrapper already brightens the whole pill on focus — the correct,
        already-designed affordance for this specific control shape.
      */}
      <div className="flex items-center gap-1 rounded-full border border-border bg-surface/80 p-1.5 pl-4 transition-colors focus-within:border-accent">
        <input
          id="password"
          type="password"
          autoFocus
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="min-h-11 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
          placeholder="••••••••"
        />
        <button
          type="submit"
          disabled={isPending || password.length === 0}
          className="inline-flex min-h-11 min-w-[88px] items-center justify-center rounded-full bg-accent px-5 text-sm font-medium text-accent-foreground outline-none transition-all disabled:opacity-40 disabled:hover:scale-100 hover:opacity-90 hover:scale-[1.03]"
        >
          {isPending ? "…" : "Enter"}
        </button>
      </div>
      {error && (
        <p className="mt-3 text-xs text-danger" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
