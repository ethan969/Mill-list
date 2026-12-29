import PasswordGateForm from "@/components/PasswordGateForm";
import BrandMark from "@/components/landing/BrandMark";
import PosterImage from "@/components/landing/PosterImage";
import PosterVideo from "@/components/landing/PosterVideo";
import KeyArtFallback from "@/components/landing/KeyArtFallback";
import ConfidentialityFooter from "@/components/landing/ConfidentialityFooter";
import type { LandingProject } from "@/components/landing/types";

export default function LandingSplit({
  project,
}: {
  project: LandingProject;
}) {
  return (
    <div className="flex flex-1 flex-col md:flex-row">
      <div className="relative h-64 w-full shrink-0 overflow-hidden bg-surface md:h-auto md:w-1/2">
        {project.hasPosterVideo || project.hasPoster ? (
          <>
            {project.hasPosterVideo ? (
              <PosterVideo
                slug={project.slug}
                className="h-full w-full object-cover"
              />
            ) : (
              <PosterImage
                slug={project.slug}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="h-full w-full object-cover"
              />
            )}
            <div aria-hidden className="key-art-scrim" />
          </>
        ) : (
          <KeyArtFallback productionCompany={project.productionCompany} />
        )}
      </div>

      <div className="flex flex-1 flex-col items-start justify-center px-8 py-16 text-left sm:px-14 md:py-24">
        <BrandMark project={project} className="animate-fade-up mb-6" />
        <h1 className="animate-fade-up line-clamp-2 text-balance font-display text-display leading-[0.85] tracking-[-0.03em]">
          {project.title}
        </h1>
        {project.tagline && (
          <p
            className="animate-fade-up mt-6 max-w-md text-balance text-sm leading-relaxed text-muted"
            style={{ animationDelay: "0.16s" }}
          >
            {project.tagline}
          </p>
        )}

        <div
          id="access"
          className="animate-fade-up mt-14 flex scroll-mt-24 flex-col items-start"
          style={{ animationDelay: "0.24s" }}
        >
          <p className="label-caps mb-5 text-muted">
            Private Data Room
          </p>
          <PasswordGateForm slug={project.slug} />
        </div>

        <ConfidentialityFooter align="left" />
      </div>
    </div>
  );
}
