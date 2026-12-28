import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import SlateEditClient from "@/components/admin/SlateEditClient";
import type { AdminSlate } from "@/components/admin/types";
import { getAppUrl } from "@/lib/site-url";

export default async function SlateEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const slate = await prisma.slate.findUnique({ where: { id } });

  if (!slate) notFound();

  // Membership rows queried directly by slateId, and member projects
  // directly by id — never through Slate.projects/SlateProject.project's
  // nested relation selects, which join on a composite (slateId/projectId,
  // companyId) FK. companyId is still nullable pre-backfill (see
  // schema.prisma), so those nested selects silently return zero rows
  // whenever it's null (NULL never equals NULL in SQL); a direct findMany
  // by the plain scalar FK isn't affected.
  const memberships = await prisma.slateProject.findMany({
    where: { slateId: id },
    orderBy: { order: "asc" },
  });
  const memberProjects = await prisma.project.findMany({
    where: { id: { in: memberships.map((m) => m.projectId) } },
    select: { id: true, slug: true, title: true, productionCompany: true },
  });
  const projectById = new Map(memberProjects.map((p) => [p.id, p]));

  const initialSlate: AdminSlate = {
    id: slate.id,
    slug: slate.slug,
    title: slate.title,
    overview: slate.overview,
    aboutContent: slate.aboutContent,
    themeId: slate.themeId,
    accentColor: slate.accentColor,
    fontId: slate.fontId,
    isPublished: slate.isPublished,
    projects: memberships
      .filter((m) => projectById.has(m.projectId))
      .map((m) => ({
        projectId: m.projectId,
        order: m.order,
        project: projectById.get(m.projectId)!,
      })),
    recoupmentStructure: slate.recoupmentStructure,
    recoupmentNote: slate.recoupmentNote,
    disclaimerText: slate.disclaimerText,
    financeDisplayCurrency: slate.financeDisplayCurrency,
  };

  return <SlateEditClient initialSlate={initialSlate} appUrl={getAppUrl()} />;
}
