import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getRoomAvailability, firstAvailableSection } from "@/lib/room-availability";
import { requireRoomAccess } from "@/lib/require-room-access";
import EmptyState from "@/components/EmptyState";

export default async function OverviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  await requireRoomAccess(slug);

  const project = await prisma.project.findUnique({
    where: { slug },
    select: {
      id: true,
      logline: true,
      approximateBudget: true,
      idealShootWindow: true,
    },
  });
  if (!project) notFound();

  if (!project.logline && !project.approximateBudget && !project.idealShootWindow) {
    const fallback = firstAvailableSection(await getRoomAvailability(project.id));
    if (fallback) redirect(`/${slug}/room/${fallback}`);
    return <EmptyState label="An overview" />;
  }

  return (
    <div className="flex flex-col gap-10">
      {project.logline && (
        <div>
          <h2 className="text-xs uppercase tracking-[0.25em] text-muted">
            Logline
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-foreground/90">
            {project.logline}
          </p>
        </div>
      )}

      {(project.approximateBudget || project.idealShootWindow) && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {project.approximateBudget && (
            <div className="rounded-lg border border-border bg-surface p-5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
                Approximate budget
              </p>
              <p className="mt-2 font-display text-xl">
                {project.approximateBudget}
              </p>
            </div>
          )}
          {project.idealShootWindow && (
            <div className="rounded-lg border border-border bg-surface p-5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
                Ideal shooting window
              </p>
              <p className="mt-2 font-display text-xl">
                {project.idealShootWindow}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
