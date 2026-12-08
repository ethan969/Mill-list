import PosterImage from "@/components/landing/PosterImage";
import PosterVideo from "@/components/landing/PosterVideo";

/**
 * Blurred, darkened key-art backdrop for a film's own pages — the brief's
 * "per-film pages use blurred, darkened key art as backdrop," distinct
 * from the landing gate's own sharper (unblurred) treatment. Mounted
 * behind the grain/vignette overlays so those read against real imagery
 * instead of a flat color. Purely decorative: the image loads at low
 * fetch priority (never the page's real LCP candidate) and always
 * requests the smallest poster variant, since blur hides detail anyway.
 */
export default function RoomBackdrop({
  slug,
  hasPoster,
  hasPosterVideo,
}: {
  slug: string;
  hasPoster: boolean;
  hasPosterVideo: boolean;
}) {
  if (!hasPoster && !hasPosterVideo) return null;

  return (
    <div aria-hidden className="absolute inset-0 -z-30 overflow-hidden">
      {hasPosterVideo ? (
        <PosterVideo
          slug={slug}
          className="h-full w-full scale-110 object-cover blur-2xl brightness-[0.35] saturate-[0.85]"
        />
      ) : (
        <PosterImage
          slug={slug}
          sizes="800px"
          priority={false}
          className="h-full w-full scale-110 object-cover blur-2xl brightness-[0.35] saturate-[0.85]"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/70 to-background" />
    </div>
  );
}
