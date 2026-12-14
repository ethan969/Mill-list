import PasswordGateForm from "@/components/PasswordGateForm";

export default function SlateLanding({
  slug,
  title,
  overview,
}: {
  slug: string;
  title: string;
  overview: string | null;
}) {
  return (
    <div className="relative isolate flex flex-1 flex-col overflow-hidden">
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
        <p className="animate-fade-up label-caps text-muted">Curated Slate</p>
        <h1
          className="animate-fade-up mt-7 max-w-4xl text-balance font-display text-display leading-[0.85] tracking-[-0.03em]"
          style={{ animationDelay: "0.08s" }}
        >
          {title}
        </h1>
        {overview && (
          <p
            className="animate-fade-up mt-7 max-w-xl text-balance text-base text-muted sm:text-lg"
            style={{ animationDelay: "0.16s" }}
          >
            {overview}
          </p>
        )}

        <div
          className="animate-fade-up mt-14 flex flex-col items-center rounded-lg border border-border bg-surface/90 px-8 py-7"
          style={{ animationDelay: "0.24s" }}
        >
          <p className="label-caps mb-5 text-muted">Private Slate</p>
          <PasswordGateForm
            slug={slug}
            authPath={`/api/slate/${slug}/auth`}
            redirectPath={`/slate/${slug}`}
          />
        </div>
      </div>

      <footer className="relative border-t border-border pb-8 pt-6 text-center text-[11px] text-muted">
        For authorized recipients only. Materials are confidential.
      </footer>
    </div>
  );
}
