"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ROOM_NAV } from "@/lib/sections";
import type { RoomAvailability } from "@/lib/room-availability";

export default function RoomNav({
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
  const isOverview = pathname === `/${slug}/room/overview`;
  // Below a 2-tab room (e.g. only "Overview" itself), silence here reads as
  // a broken or abandoned link rather than an early-stage room — see F11.
  const moreComing = items.length > 0 && items.length <= 2;

  async function handleExit() {
    await fetch(`/api/room/${slug}/logout`, { method: "POST" });
    router.push(`/${slug}`);
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-30 bg-background/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-4 sm:px-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 flex-col gap-0.5">
            <h1
              className={
                logoUrl
                  ? "sr-only"
                  : isOverview
                    ? "font-display text-section leading-none text-foreground"
                    : "label-caps text-foreground"
              }
            >
              {title}
            </h1>
            {logoUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={logoUrl} alt={title} className="h-6 w-auto object-contain" />
            )}
            <p className="label-caps text-muted">{productionCompany}</p>
          </div>
          <button
            onClick={handleExit}
            className="label-caps inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full border border-border px-4 text-muted transition-colors hover:border-foreground/50 hover:text-foreground"
          >
            Exit room
          </button>
        </div>
        {items.length > 0 && (
          <nav className="flex flex-wrap items-center gap-2 overflow-x-auto">
            {items.map((item) => {
              const href = `/${slug}/room/${item.slug}`;
              const active = pathname?.startsWith(href);
              return (
                <Link
                  key={item.slug}
                  href={href}
                  className={`label-caps inline-flex min-h-11 items-center whitespace-nowrap rounded-full border px-4 transition-colors ${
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
              <span className="label-caps text-muted">More materials coming soon</span>
            )}
          </nav>
        )}
      </div>
      <div aria-hidden className="border-b border-border" />
    </header>
  );
}
