import SlateFilmCard, { type SlateFilm } from "@/components/slate/SlateFilmCard";
import SlateExitButton from "@/components/slate/SlateExitButton";
import SlateFinanceOverview, {
  type SlateFinanceData,
} from "@/components/slate/SlateFinanceOverview";

export default function SlateFilmGrid({
  slug,
  title,
  overview,
  aboutContent,
  films,
  finance,
}: {
  slug: string;
  title: string;
  overview: string | null;
  aboutContent: string | null;
  films: SlateFilm[];
  finance: SlateFinanceData | null;
}) {
  const aboutParagraphs = (aboutContent || "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="relative isolate flex flex-1 flex-col overflow-hidden">
      <div aria-hidden className="grain-overlay -z-10" />
      <div aria-hidden className="vignette-overlay -z-10" />
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 sm:px-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="label-caps text-muted">
                Curated Slate
              </p>
              <h1 className="mt-2 font-display text-4xl">{title}</h1>
            </div>
            <SlateExitButton slug={slug} />
          </div>
          {overview && (
            <p className="max-w-2xl text-sm text-muted">{overview}</p>
          )}
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-5 py-10 sm:px-8">
        {aboutParagraphs.length > 0 && (
          <div className="flex max-w-2xl flex-col gap-4 text-sm leading-relaxed text-foreground/90">
            {aboutParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        )}

        {finance && <SlateFinanceOverview slug={slug} finance={finance} />}

        {films.length === 0 ? (
          <p className="text-sm text-muted">
            This slate doesn&apos;t have any films available yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {films.map((film, i) => (
              <div
                key={film.slug}
                className="animate-fade-up"
                style={{ animationDelay: `${Math.min(i, 6) * 80}ms` }}
              >
                <SlateFilmCard slateSlug={slug} film={film} />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
