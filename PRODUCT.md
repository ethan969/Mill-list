# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary (admin): production companies managing one or more films' data rooms from a single admin panel. Today that's Token Productions' own slate; white-labeling the product for other production companies is an intended future direction (not yet built).

Secondary (visitors): financiers/investors and distributors/sales agents reviewing a specific film's data room. Which type a given project serves is decided deal-by-deal, not fixed per film — the same product covers both financing-stage and sales-stage conversations.

## Product Purpose

Mill List is a password-gated, per-film "data room" that presents a film's script, creative deck, financials, about-us material, production plan, and gallery/references as a clean, interactive pitch packet — instead of a folder of attachments or a generic file-sharing link. It exists to let a production company control exactly what a financier, distributor, or sales agent sees, track who viewed what, and watermark anything that leaves the room with that recipient's identity.

## Positioning

Unlike a generic data room (DocSend, a shared Drive folder, a password-protected PDF), Mill List is purpose-built for film packaging: one admin panel runs unlimited projects, each independently branded (theme, titling font, accent color, logo, landing layout, room layout) and independently passworded, all served under one professional custom domain rather than a generic `*.vercel.app`/file-host link. Every watermarked download is delivered by email rather than a direct browser download — which both proves the watermark is attached to a real recipient and gives the sender a lead record of who requested what and whether they opened it.

## Operating Context

Used deal-by-deal: a production company (admin) assembles a project's materials, sets its branding/password, and sends the resulting link to a financier or distributor as part of a financing or sales conversation. The recipient enters the password once, browses the room's sections in-browser (flick-through PDF viewer, no default downloads), and can request a watermarked copy of a document by email if they need to keep or forward it. The admin reviews the Leads tab afterward to see who requested a document, whether the email sent, and whether the link was opened.

## Capabilities and Constraints

- Admin panel (`/admin`): create/edit projects and slates, upload documents per section (Script, Creative Deck, Financials, About Us, Production Plan, Gallery & References), manage gallery/reference links, set password, theme, titling font, accent override, landing layout (centered wordmark / split poster / full-bleed one-sheet), room layout (top tabs / sidebar file-browser), logo, publish/unpublish, export leads as CSV.
- Client-facing room: password gate, in-browser PDF viewer (page-by-page, keyboard/swipe/slider navigation), no direct downloads by default.
- Watermarked downloads: visitor supplies email, server stamps a fresh copy with email + project name + timestamp tiled across every page, then emails a signed, expiring link. Every request logs as a lead with send/open status.
- Admin-facing links (room/slate "view" links, public URL previews) must always resolve through the canonical custom domain (`APP_URL`, currently `https://dataroom.token-productions.com`), never a `*.vercel.app` alias — see `src/lib/site-url.ts`. Room/slate URLs are slug-based DB lookups, decoupled from any specific deployment, so a sent link keeps working across patches.
- Admin identity: TOTP-based 2FA login.
- Existing stack (not a decision point here): Next.js 16 App Router, TypeScript, Tailwind CSS 4, PostgreSQL + Prisma, S3-compatible object storage (local-disk fallback in dev), pdf-lib (watermarking), react-pdf (viewer), jose (signed cookie sessions), Resend (download emails). Deployed on Vercel.

## Brand Commitments

Token Productions is the current (and so far only) operator. Per-project branding (logo, theme, font, accent, layout) is admin-configurable per film rather than fixed to one house style. See `DESIGN.md` for the current default visual system (midnight-gold theme, Fraunces/Inter typography, grain/vignette treatment, no drop shadows) and `src/lib/themes.ts` for the full 6-theme picker. Because white-labeling for other production companies is a stated future direction, admin-facing concepts (themes, branding, custom domains) should stay generic rather than Token-specific.

## Evidence on Hand

No testimonials, press, or case studies on file. Real production data rooms and real client traffic exist in the live database (confirmed: real financiers/distributors have hit the password gate on live projects), but no sample content ships in the repo itself.

## Product Principles

1. The link is the deliverable — it must always look professional (custom domain, correct branding) and keep working across every patch, since it's often already in a financier's or distributor's inbox before the next deploy.
2. Control what leaves the room — nothing is a free download by default; anything that does leave is watermarked to a named recipient and logged as a lead.
3. One system, many films — adding a new project/deal means configuring branding and uploading materials, never writing code.
4. Built to eventually serve other production companies, not just Token Productions, so admin-facing concepts should stay generic rather than Token-specific.

## Accessibility & Inclusion

Target standard: WCAG 2.1 AA, across both the admin panel and the client-facing data room (confirmed by user, 2026-12-29). Not yet audited against this standard.
