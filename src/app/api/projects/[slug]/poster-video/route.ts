import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getObjectWebStream } from "@/lib/storage";

// Public, unauthenticated — same posture as the poster route: this is
// landing-page art shown before the password gate, not a confidential
// document. No variants/transforms (unlike the poster's AVIF/WebP sizes):
// it's always the original upload, streamed straight through.
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const project = await prisma.project.findUnique({
    where: { slug },
    select: { posterVideoKey: true, posterVideoMimeType: true },
  });

  if (!project || !project.posterVideoKey) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  const stream = await getObjectWebStream(project.posterVideoKey);
  return new NextResponse(stream, {
    headers: {
      "Content-Type": project.posterVideoMimeType || "video/mp4",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
