<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Design — MANDATORY before any UI work

**Single source of truth: `app/design-system/page.tsx`** (the control center).
**Rule book: `docs/DESIGN-RULES.md`** (must read before touching any UI).

The control center is a 1:1 mirror of the Figma design system. It defines
every color, spacing step, radius, shadow, and font choice that exists on
this site. If something is not in the control center, it does not exist —
do not invent hex codes, off-scale spacing, or new fonts.

Before any UI edit:

1. Read `docs/DESIGN-RULES.md` end-to-end.
2. Read `app/design-system/page.tsx` so you know what tokens are available.
3. Use only semantic tokens (`bg-background-brand`, `text-content-brand`,
   `border-border-muted`, etc.) — never hex/rgba/hsl in component code.
4. For alpha, use Tailwind's `/40` modifier or `color-mix(in srgb,
   var(--color-X) N%, transparent)`. Never `rgba(R,G,B,N)`.
5. For spacing, use Tailwind defaults (which align 1:1 with the Borkd
   `--size-*` scale) or `[padding:var(--size-md)]` for named tokens.
6. If you genuinely need a new token, add it to `styles/tokens/*.css` +
   `app/globals.css` + render it in `/design-system` first. Then use it.

Failure to follow this leaves "AI tells" all over the codebase
(hardcoded brand-color rgba, off-scale paddings, inconsistent radii)
and breaks the promise that a Figma edit propagates to the site.

## Session start (Claude)

ALWAYS invoke these two skills at the start of every session, before any
other work — including before answering "what's the state of the project?"
or any clarifying questions:

1. `andrej-karpathy-skills:karpathy-guidelines` — durable behavioral
   guidelines (think before coding, simplicity first, surgical changes,
   goal-driven execution). Bias toward caution; push back on speculative
   complexity.
2. `codex-cowork` — adversarial review contract. Every spec, plan, design
   decision, and substantial code change goes through the
   `codex:codex-rescue` subagent for review before the user proceeds.

These are not optional. Do not skip even for simple tasks. If the session
loads without these skills available, surface that immediately instead of
silently proceeding.

## Waitlist

There is no signup form or waitlist API route. No waitlist Supabase or
Resend settings are required. Keep `@supabase/supabase-js` for the
email updates flow in `app/email-updates/flow.ts`.

## Email DNS

- **Verified Resend domain:** `team.borkd.app` (Tokyo region, sending only).
- **Squarespace DNS records added under the `borkd.app` zone:**
  - DKIM: TXT `resend._domainkey.team` → `p=MIGfMA…QIDAQAB`
  - SPF MX: `send.team` priority 10 → `feedback-smtp.ap-northeast-1.amazonses.com`
  - SPF TXT: `send.team` → `v=spf1 include:amazonses.com ~all`
  - DMARC: TXT `_dmarc` (**ROOT** — not `_dmarc.team`) → `v=DMARC1; p=none;`
- **DMARC at root:** Resend's recommended default. Applies to all of
  borkd.app including Google Workspace mail. Currently `p=none` so no
  enforcement; tightening to `quarantine`/`reject` would affect both
  Resend and Google paths — touch with care.
