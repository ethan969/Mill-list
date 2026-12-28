"use client";

import { useState } from "react";
import { inputClass, Field, slugify } from "@/components/admin/FormField";
import type { AdminSlate } from "@/components/admin/types";

export default function SlateDetailsPanel({
  slate,
  onUpdate,
  appUrl,
}: {
  slate: AdminSlate;
  onUpdate: (patch: Partial<AdminSlate>) => void;
  /** The canonical public domain — see src/lib/site-url.ts. */
  appUrl: string;
}) {
  const [form, setForm] = useState({
    title: slate.title,
    slug: slate.slug,
    overview: slate.overview ?? "",
    aboutContent: slate.aboutContent ?? "",
  });
  const [newPassword, setNewPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [revoking, setRevoking] = useState(false);

  async function save(extra: Record<string, unknown> = {}) {
    setSaving(true);
    setError(null);
    setMessage(null);
    try {
      const res = await fetch(`/api/admin/slates/${slate.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, ...extra }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Couldn't save changes.");
        return;
      }
      onUpdate(data.slate);
      setMessage("Saved.");
      setNewPassword("");
    } catch {
      setError("Network error.");
    } finally {
      setSaving(false);
    }
  }

  async function handleRevokeSessions() {
    if (
      !confirm(
        "Sign out everyone currently viewing this slate? They'll need to enter the password again."
      )
    ) {
      return;
    }
    setRevoking(true);
    setError(null);
    setMessage(null);
    try {
      const res = await fetch(`/api/admin/slates/${slate.id}/revoke-sessions`, {
        method: "POST",
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Couldn't revoke sessions.");
        return;
      }
      setMessage("Every slate viewer session has been signed out.");
    } catch {
      setError("Network error.");
    } finally {
      setRevoking(false);
    }
  }

  const publicUrl = `${appUrl || (typeof window !== "undefined" ? window.location.origin : "")}/slate/${form.slug}`;

  return (
    <div className="flex max-w-xl flex-col gap-8">
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="label-caps text-muted">
            Details
          </h2>
          <button
            onClick={() => save()}
            disabled={saving}
            className="rounded-md bg-accent px-4 py-1.5 text-xs font-medium text-accent-foreground disabled:opacity-40 hover:opacity-90 transition-opacity"
          >
            {saving ? "Saving…" : "Save"}
          </button>
        </div>

        <Field label="Slate title">
          <input
            className={inputClass}
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
          />
        </Field>

        <Field label="URL slug" hint={publicUrl}>
          <input
            className={`${inputClass} font-mono`}
            value={form.slug}
            onChange={(e) =>
              setForm((f) => ({ ...f, slug: slugify(e.target.value) }))
            }
          />
        </Field>

        <Field label="Overview" hint="A short teaser, shown even before the password is entered">
          <textarea
            className={`${inputClass} min-h-24`}
            value={form.overview}
            onChange={(e) =>
              setForm((f) => ({ ...f, overview: e.target.value }))
            }
          />
        </Field>

        <Field
          label="About us"
          hint="The slate's own intro page, shown once inside — separate paragraphs with a blank line"
        >
          <textarea
            className={`${inputClass} min-h-40`}
            value={form.aboutContent}
            onChange={(e) =>
              setForm((f) => ({ ...f, aboutContent: e.target.value }))
            }
          />
        </Field>

        {error && <p className="text-xs text-danger">{error}</p>}
        {message && <p className="text-xs text-accent">{message}</p>}
      </section>

      <section className="flex flex-col gap-3 border-t border-border pt-6">
        <h2 className="label-caps text-muted">Publish</h2>
        <div className="flex items-center justify-between rounded-md border border-border bg-surface px-4 py-3">
          <div>
            <p className="text-sm">{slate.isPublished ? "Live" : "Draft"}</p>
            <p className="text-xs text-muted">
              {slate.isPublished
                ? "Anyone with the link and password can access this slate."
                : "The slate is hidden until you publish it."}
            </p>
          </div>
          <button
            onClick={() => save({ isPublished: !slate.isPublished })}
            className="rounded-md border border-border px-3 py-1.5 text-xs hover:border-accent hover:text-accent transition-colors"
          >
            {slate.isPublished ? "Unpublish" : "Publish"}
          </button>
        </div>
      </section>

      <section className="flex flex-col gap-3 border-t border-border pt-6">
        <h2 className="label-caps text-muted">
          Slate password
        </h2>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="New password"
            className={`${inputClass} flex-1 font-mono`}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
          <button
            onClick={() => save({ password: newPassword })}
            disabled={newPassword.length < 4 || saving}
            className="rounded-md border border-border px-4 py-2 text-xs hover:border-accent hover:text-accent transition-colors disabled:opacity-40"
          >
            Update
          </button>
        </div>
        <p className="text-xs text-muted">
          Changing the password automatically signs out everyone currently
          viewing this slate.
        </p>

        <div className="mt-2 flex items-center justify-between rounded-md border border-border bg-surface px-4 py-3">
          <div>
            <p className="text-sm">Revoke all slate sessions</p>
            <p className="text-xs text-muted">
              Signs everyone out immediately, without changing the password.
            </p>
          </div>
          <button
            onClick={handleRevokeSessions}
            disabled={revoking}
            className="shrink-0 rounded-md border border-border px-3 py-1.5 text-xs text-danger hover:border-danger transition-colors disabled:opacity-40"
          >
            {revoking ? "Revoking…" : "Revoke"}
          </button>
        </div>
      </section>
    </div>
  );
}
