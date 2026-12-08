import "server-only";
import { prisma } from "@/lib/db";
import type { GalleryItemType } from "@prisma/client";

export async function createGalleryItemRecord(params: {
  projectId: string;
  /// Must match the project's own companyId — GalleryItem's composite FK
  /// (projectId, companyId) makes a mismatch physically unrepresentable
  /// at the database level (see tenant-db.test.ts), but Postgres's
  /// MATCH SIMPLE leaves that FK unenforced when companyId is null, so
  /// omitting it here would silently create a row whose `project`
  /// relation never resolves (the public gallery file route reads
  /// through that relation and would 404 for such a row).
  companyId: string | null;
  type: GalleryItemType;
  fileName: string;
  mimeType: string;
  caption?: string | null;
  fileKey: string;
}) {
  const maxOrder = await prisma.galleryItem.aggregate({
    where: { projectId: params.projectId },
    _max: { order: true },
  });

  return prisma.galleryItem.create({
    data: {
      projectId: params.projectId,
      companyId: params.companyId,
      type: params.type,
      fileKey: params.fileKey,
      fileName: params.fileName,
      mimeType: params.mimeType,
      caption: params.caption || null,
      order: (maxOrder._max.order ?? -1) + 1,
    },
  });
}
