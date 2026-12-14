"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ROOM_NAV } from "@/lib/sections";
import type { RoomAvailability } from "@/lib/room-availability";

export default function RoomSidebar({
  slug,
  title,
  logoUrl,
  availability,
}: {
  slug: string;
  title: string;
  logoUrl?: string | null;
  availability: RoomAvailability;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const items = ROOM_NAV.filter((item) => availability[item.slug]);

  async function handleExit() {
    await fetch(`/api/room/${slug}/logout`, { method: "POST" });
    router.push(`/${slug}`);
    router.refresh();
  }

  return (
    <aside className="sticky top-0 flex h-screen w-56 shrink-0 flex-col justify-between border-r border-border px-5 py-6 sm:w-64">
      <div>
        {logoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logoUrl} alt={title} className="h-7 w-auto object-contain" />
        ) : (
          <p className="label-caps text-foreground">{title}</p>
        )}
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
                className={`label-caps rounded-full border px-4 py-2.5 transition-colors ${
                  active
                    ? "border-foreground/30 bg-foreground/10 text-foreground"
                    : "border-transparent text-muted hover:border-border hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
      <button
        onClick={handleExit}
        className="label-caps w-fit rounded-full border border-border px-4 py-2 text-muted transition-colors hover:border-foreground/50 hover:text-foreground"
      >
        Exit room
      </button>
    </aside>
  );
}
