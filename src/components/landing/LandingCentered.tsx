import PasswordGateForm from "@/components/PasswordGateForm";
import GateNav from "@/components/landing/GateNav";
import PosterImage from "@/components/landing/PosterImage";
import PosterVideo from "@/components/landing/PosterVideo";
import type { LandingProject } from "@/components/landing/types";

export default function LandingCentered({
  project,
}: {
  project: LandingProject;
}) {
  const hasBackgroundArt = project.hasPosterVideo || project.hasPoster;

  return (
    <div className="relative isolate flex flex-1 flex-col overflow-hidden">
      <GateNav project={project} />

      {hasBackgroundArt && (
        <div className="absolute inset-0 -z-20 overflow-hidden">
          {project.hasPosterVideo ? (
            <PosterVideo slug={project.slug} className="h-full w-full object-cover" />
          ) : (
            <PosterImage
              slug={project.slug}
              sizes="100vw"
              className="h-full w-full object-cover"
            />
          )}
          <div aria-hidden className="key-art-scrim" />
        </div>
      )}

      <div className="flex flex-1 flex-col items-center justify-end px-6 pb-20 pt-32 text-center sm:pb-24">
        <h1 className="animate-fade-up max-w-5xl text-balance font-display text-display leading-[0.85] tracking-[-0.03em]">
          {project.title}
        </h1>
        {project.tagline && (
          <p
            className="animate-fade-up mt-7 max-w-xl text-balance text-base text-muted sm:text-lg"
            style={{ animationDelay: "0.1s" }}
          >
            {project.tagline}
          </p>
        )}

        <div
          id="access"
          className="animate-fade-up mt-14 flex scroll-mt-24 flex-col items-center rounded-lg border border-border bg-surface/90 px-8 py-7"
          style={{ animationDelay: "0.18s" }}
        >
          <p className="label-caps mb-5 text-muted">Private Data Room</p>
          <PasswordGateForm slug={project.slug} />
        </div>
      </div>

      <footer className="relative border-t border-border pb-8 pt-6 text-center text-[11px] tracking-wide text-muted">
        For authorized recipients only. Materials are confidential.
      </footer>
    </div>
  );
}
