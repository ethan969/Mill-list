import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getRoomAvailability, firstAvailableSection } from "@/lib/room-availability";
import { requireRoomAccess } from "@/lib/require-room-access";
import EmptyState from "@/components/EmptyState";
import FinanceStat from "@/components/FinanceStat";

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
    return (
      <EmptyState
        label="An overview"
        message="This room is still being put together — check back soon."
      />
    );
  }

  return (
    <div className="flex flex-col gap-10">
      {project.logline && (
        <div>
          <h2 className="label-caps text-muted">Logline</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-foreground/90">
            {project.logline}
          </p>
        </div>
      )}

      {(project.approximateBudget || project.idealShootWindow) && (
        <div className="flex flex-wrap gap-x-8 gap-y-5">
          {project.approximateBudget && (
            <FinanceStat
              label="Approximate budget"
              value={project.approximateBudget}
              divider="left"
            />
          )}
          {project.idealShootWindow && (
            <FinanceStat
              label="Ideal shooting window"
              value={project.idealShootWindow}
              icon="calendar"
              divider="left"
            />
          )}
        </div>
      )}
    </div>
  );
}
