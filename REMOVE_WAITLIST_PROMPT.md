# CALURIX AI — REMOVE WAITLIST PROMPT
Paste into Claude Code in the website project. Replace {{PLAY_STORE_URL}} with the real listing URL first.

---

TASK: Completely and safely remove the waitlist/email-capture feature. Every download CTA must link directly to the Play Store. Nothing else on the site may change.

The Play Store URL is: {{PLAY_STORE_URL}}

Work in this exact order — investigate before deleting:

## STEP 1 — MAP THE FEATURE FIRST (no edits yet)
Search the entire codebase and list every file that references any of: `supabase`, `website_leads`, `waitlist`, `modal`, `Notify`, `Be first in line`, `PLAY_STORE_URL`, `VITE_SUPABASE`. Show me the list with one line on each file's role before changing anything.

## STEP 2 — REWIRE EVERY CTA
1. In `src/config.js` (or wherever the constant lives), set `PLAY_STORE_URL = "{{PLAY_STORE_URL}}"`.
2. Convert every download CTA into a plain anchor: `<a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">`. Audit ALL of them — nav "Get the app", hero "Download for Android", pricing "Download free" and "Go Pro", final CTA band button, Google Play badge image link, and the sticky mobile bottom bar "Get app". None may open a modal or reference an email form.
3. The "See how it works" outline button keeps its smooth-scroll behavior — do not touch it.

## STEP 3 — DELETE THE DEAD FEATURE
Only after Step 2 builds cleanly:
1. Delete the waitlist modal component file(s) and any email-form components used only by it.
2. Delete the Supabase client/helper file and all its imports.
3. Run `npm uninstall @supabase/supabase-js`.
4. Delete `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from `.env` and `.env.example` (delete the files entirely if now empty).
5. Remove any waitlist-related state, handlers, or context from section components (hero, pricing, CTA band, sticky bar, nav).

## STEP 4 — VERIFY NOTHING BROKE
1. `grep` the entire src/ and public/ for `supabase`, `waitlist`, `website_leads`, `Notify me`, `VITE_SUPABASE` — must return zero matches.
2. `npm run build` passes with zero errors and zero unused-import warnings.
3. Run the dev server and confirm: every download CTA opens {{PLAY_STORE_URL}} in a new tab; the FAQ accordion, currency toggle, smooth-scroll anchors, hamburger menu and sticky mobile bar still work; no console errors on load or on any click.
4. Check site copy for any leftover waitlist language ("be first in line", "join the waitlist", "we'll email you") — including FAQ answers and the final CTA caption — and update it to download language.
5. Report: files deleted, files edited, and confirmation that the grep in #1 came back empty.

Do NOT touch: the design system, blog pages, legal pages, SEO tags, or any visual styling.
