import PasswordGateForm from "@/components/PasswordGateForm";
import GateNav from "@/components/landing/GateNav";
import PosterImage from "@/components/landing/PosterImage";
import PosterVideo from "@/components/landing/PosterVideo";
import KeyArtFallback from "@/components/landing/KeyArtFallback";
import ConfidentialityFooter from "@/components/landing/ConfidentialityFooter";
import type { LandingProject } from "@/components/landing/types";

export default function LandingFullBleed({
  project,
}: {
  project: LandingProject;
}) {
  const hasBackgroundArt = project.hasPosterVideo || project.hasPoster;

  return (
    <div className="relative isolate flex flex-1 flex-col justify-end overflow-hidden">
      <GateNav project={project} />
      <div className="absolute inset-0 -z-10">
        {hasBackgroundArt ? (
          <>
            {project.hasPosterVideo ? (
              <PosterVideo
                slug={project.slug}
                className="h-full w-full object-cover"
              />
            ) : (
              <PosterImage
                slug={project.slug}
                sizes="100vw"
                className="h-full w-full object-cover"
              />
            )}
            <div aria-hidden className="key-art-scrim" />
          </>
        ) : (
          <KeyArtFallback productionCompany={project.productionCompany} position="top" />
        )}
      </div>

      <div className="flex flex-col items-center px-6 pb-16 pt-40 text-center sm:pb-24">
        <h1 className="animate-fade-up line-clamp-3 max-w-4xl text-balance font-display text-display leading-[0.85] tracking-[-0.03em]">
          {project.title}
        </h1>
        {project.tagline && (
          <p
            className="animate-fade-up mt-6 max-w-xl text-balance text-sm leading-relaxed text-muted"
            style={{ animationDelay: "0.16s" }}
          >
            {project.tagline}
          </p>
        )}

        <div
          id="access"
          className="animate-fade-up mt-12 flex scroll-mt-24 flex-col items-center"
          style={{ animationDelay: "0.24s" }}
        >
          <p className="label-caps mb-5 text-muted">
            Private Data Room
          </p>
          <PasswordGateForm slug={project.slug} />
        </div>

        <ConfidentialityFooter />
      </div>
    </div>
  );
}
