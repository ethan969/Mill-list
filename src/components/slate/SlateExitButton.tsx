"use client";

import { useRouter } from "next/navigation";

export default function SlateExitButton({ slug }: { slug: string }) {
  const router = useRouter();

  async function handleExit() {
    await fetch(`/api/slate/${slug}/logout`, { method: "POST" });
    router.refresh();
  }

  return (
    <button
      onClick={handleExit}
      className="label-caps shrink-0 rounded-full border border-border px-4 py-2 text-muted transition-colors hover:border-foreground/50 hover:text-foreground"
    >
      Exit slate
    </button>
  );
}
