/**
 * Landing-page background video — takes the same slot PosterImage fills,
 * when a project has one. Muted/looped/autoplaying ambient background
 * footage, not a media player: no controls, since there's nothing for an
 * unauthenticated visitor to interact with here besides the password form.
 */
export default function PosterVideo({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  return (
    <video
      src={`/api/projects/${slug}/poster-video`}
      autoPlay
      muted
      loop
      playsInline
      className={className}
    />
  );
}
