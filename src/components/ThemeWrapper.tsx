/**
 * Previously applied a project's chosen theme/accent/font (see
 * src/lib/themes.ts). Per DESIGN.md §0, the monochrome system replaces
 * that picker entirely — every page now renders the same fixed tokens,
 * so this component just applies them and ignores the per-project
 * props. They stay in the signature (unused) so every call site — which
 * still fetches themeId/accentColor/fontId from Prisma and passes them
 * through — needs no changes; the underlying columns and the admin API
 * that validates them are untouched, only the rendering layer stopped
 * consuming them.
 */
export default function ThemeWrapper({
  className,
  children,
}: {
  themeId?: string | null;
  accentColor?: string | null;
  fontId?: string | null;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`bg-background text-foreground ${className ?? ""}`}>
      {children}
    </div>
  );
}
