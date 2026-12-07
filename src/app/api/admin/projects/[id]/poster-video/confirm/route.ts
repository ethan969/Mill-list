import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { headObject, deleteObject } from "@/lib/storage";
import { POSTER_VIDEO_MIME_TYPES } from "@/lib/upload-limits";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });

  const { id } = await params;
  const project = await prisma.project.findUnique({ where: { id } });
  if (!project) return NextResponse.json({ error: "Not found." }, { status: 404 });

  const body = await request.json().catch(() => null);
  const key = body?.key;
  const contentType = body?.contentType;

  if (typeof key !== "string" || !key.startsWith(`projects/${id}/poster-video/`)) {
    return NextResponse.json({ error: "Invalid upload reference." }, { status: 400 });
  }
  if (typeof contentType !== "string" || !POSTER_VIDEO_MIME_TYPES.has(contentType)) {
    return NextResponse.json({ error: "Invalid file type." }, { status: 400 });
  }

  const stat = await headObject(key);
  if (!stat) {
    return NextResponse.json(
      { error: "Upload didn't complete — the file wasn't found in storage." },
      { status: 400 }
    );
  }

  if (project.posterVideoKey && project.posterVideoKey !== key) {
    await deleteObject(project.posterVideoKey).catch(() => {});
  }

  const updated = await prisma.project.update({
    where: { id },
    data: { posterVideoKey: key, posterVideoMimeType: contentType },
  });

  return NextResponse.json({ project: updated });
}
