import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import ProjectEditClient from "@/components/admin/ProjectEditClient";
import type { AdminProject } from "@/components/admin/types";
import { bigIntMinorToNumber } from "@/lib/money";
import { getAppUrl } from "@/lib/site-url";

export default async function ProjectEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const project = await prisma.project.findUnique({
    where: { id },
    include: {
      documents: { orderBy: { order: "asc" } },
      gallery: { orderBy: { order: "asc" } },
      references: { orderBy: { order: "asc" } },
      _count: { select: { downloads: true } },
    },
  });

  if (!project) notFound();

  // Queried directly by projectId rather than through the Project.financeSources
  // relation — that relation joins on the composite (projectId, companyId) FK,
  // and companyId is still nullable pre-backfill (see schema.prisma), so the
  // nested relation silently returns zero rows whenever a project's companyId
  // is null (NULL never equals NULL in SQL). A direct findMany isn't affected.
  const financeSources = await prisma.financeSource.findMany({
    where: { projectId: id },
    orderBy: { order: "asc" },
  });

  const initialProject: AdminProject = {
    id: project.id,
    slug: project.slug,
    title: project.title,
    productionCompany: project.productionCompany,
    tagline: project.tagline,
    logline: project.logline,
    posterKey: project.posterKey,
    posterVideoKey: project.posterVideoKey,
    logoKey: project.logoKey,
    themeId: project.themeId,
    accentColor: project.accentColor,
    fontId: project.fontId,
    landingLayout: project.landingLayout,
    roomLayout: project.roomLayout,
    isPublished: project.isPublished,
    aboutContent: project.aboutContent,
    aboutTeam: Array.isArray(project.aboutTeam)
      ? (project.aboutTeam as unknown as AdminProject["aboutTeam"])
      : [],
    approximateBudget: project.approximateBudget,
    idealShootWindow: project.idealShootWindow,
    documents: project.documents.map((d) => ({
      id: d.id,
      section: d.section,
      title: d.title,
      fileName: d.fileName,
      fileSize: d.fileSize,
      order: d.order,
      createdAt: d.createdAt.toISOString(),
    })),
    gallery: project.gallery.map((g) => ({
      id: g.id,
      type: g.type,
      fileName: g.fileName,
      caption: g.caption,
      order: g.order,
    })),
    references: project.references.map((r) => ({
      id: r.id,
      label: r.label,
      url: r.url,
      order: r.order,
    })),
    _count: { downloads: project._count.downloads },
    currency: project.currency,
    grossBudget: bigIntMinorToNumber(project.grossBudget),
    equitySought: bigIntMinorToNumber(project.equitySought),
    minimumTicket: bigIntMinorToNumber(project.minimumTicket),
    financeUpdatedAt: project.financeUpdatedAt
      ? project.financeUpdatedAt.toISOString()
      : null,
    financeSources: financeSources.map((s) => ({
      id: s.id,
      name: s.name,
      type: s.type,
      amount: bigIntMinorToNumber(s.amount)!,
      status: s.status,
      recoups: s.recoups,
      recoupmentPosition: s.recoupmentPosition,
      recoupmentPremiumBps: s.recoupmentPremiumBps,
      order: s.order,
    })),
  };

  return <ProjectEditClient initialProject={initialProject} appUrl={getAppUrl()} />;
}
