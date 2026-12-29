"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ROOM_NAV } from "@/lib/sections";
import type { RoomAvailability } from "@/lib/room-availability";

export default function RoomSidebar({
  slug,
  title,
  productionCompany,
  logoUrl,
  availability,
}: {
  slug: string;
  title: string;
  productionCompany: string;
  logoUrl?: string | null;
  availability: RoomAvailability;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const items = ROOM_NAV.filter((item) => availability[item.slug]);
  // Below a 2-tab room (e.g. only "Overview" itself), silence here reads as
  // a broken or abandoned link rather than an early-stage room — see F11.
  const moreComing = items.length > 0 && items.length <= 2;

  async function handleExit() {
    await fetch(`/api/room/${slug}/logout`, { method: "POST" });
    router.push(`/${slug}`);
    router.refresh();
  }

  return (
    <aside className="sticky top-0 flex h-screen w-56 shrink-0 flex-col justify-between border-r border-border px-5 py-6 sm:w-64">
      <div>
        {/*
          No Overview hero-size escalation here (unlike RoomNav): a fixed
          ~224-256px sidebar column has nowhere near a top-nav bar's width
          to absorb Section-tier type, so a long title wraps to many lines
          and dominates the whole sidebar instead of reading as a moment.
        */}
        <h1 className={logoUrl ? "sr-only" : "label-caps text-foreground"}>
          {title}
        </h1>
        {logoUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logoUrl} alt={title} className="h-7 w-auto object-contain" />
        )}
        <p className="label-caps mt-0.5 text-muted">{productionCompany}</p>
        <nav className="mt-8 flex flex-col gap-1">
          {items.length === 0 && (
            <p className="text-xs text-muted">Nothing published yet.</p>
          )}
          {items.map((item) => {
            const href = `/${slug}/room/${item.slug}`;
            const active = pathname?.startsWith(href);
            return (
              <Link
                key={item.slug}
                href={href}
                className={`label-caps inline-flex min-h-11 items-center rounded-full border px-4 transition-colors ${
                  active
                    ? "border-foreground/30 bg-foreground/10 text-foreground"
                    : "border-transparent text-muted hover:border-border hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          {moreComing && (
            <p className="label-caps mt-1 text-muted">More materials coming soon</p>
          )}
        </nav>
      </div>
      <button
        onClick={handleExit}
        className="label-caps inline-flex min-h-11 w-fit items-center rounded-full border border-border px-4 text-muted transition-colors hover:border-foreground/50 hover:text-foreground"
      >
        Exit room
      </button>
    </aside>
  );
}
