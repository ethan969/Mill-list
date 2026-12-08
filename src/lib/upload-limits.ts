export const DOCUMENT_MIME_TYPES = new Set(["application/pdf"]);
export const MAX_DOCUMENT_BYTES = 500 * 1024 * 1024; // 500MB

export const GALLERY_IMAGE_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);
export const GALLERY_VIDEO_MIME_TYPES = new Set([
  "video/mp4",
  "video/webm",
  "video/quicktime",
]);
export const GALLERY_AUDIO_MIME_TYPES = new Set([
  "audio/mpeg",
  "audio/wav",
  "audio/ogg",
  "audio/mp4",
]);
export const GALLERY_MIME_TYPES = new Set([
  ...GALLERY_IMAGE_MIME_TYPES,
  ...GALLERY_VIDEO_MIME_TYPES,
  ...GALLERY_AUDIO_MIME_TYPES,
]);
export const MAX_GALLERY_BYTES = 2 * 1024 * 1024 * 1024; // 2GB

/** Derives a GalleryItem's `type` from its upload's MIME type. */
export function galleryItemTypeFromMime(mimeType: string): "IMAGE" | "VIDEO" | "AUDIO" {
  if (GALLERY_VIDEO_MIME_TYPES.has(mimeType)) return "VIDEO";
  if (GALLERY_AUDIO_MIME_TYPES.has(mimeType)) return "AUDIO";
  return "IMAGE";
}

export const POSTER_VIDEO_MIME_TYPES = new Set([
  "video/mp4",
  "video/webm",
  "video/quicktime",
]);
// A looping, muted landing-page background clip is served with no Range
// support (see src/app/api/projects/[slug]/poster-video/route.ts) and is
// the public landing page's first paint — much smaller than a gallery
// video needs to be.
export const MAX_POSTER_VIDEO_BYTES = 200 * 1024 * 1024; // 200MB
