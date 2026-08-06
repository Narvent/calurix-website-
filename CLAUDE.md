# CLAUDE.md — Calurix AI Marketing Website

Official marketing website for **Calurix AI** — Kenya's first AI-powered calorie tracker built on official Kenyan nutrition data (KFCT). This is a product marketing site only: it sells the outcome (reach your body goals faster), never the tech stack. Do NOT mention Flutter, Supabase, Gemini, FatSecret, or any architecture anywhere on the site.

Stack: Vite + React + Tailwind CSS. Single-page site (`App.jsx` composed of section components in `src/sections/`), shared UI in `src/components/`. Only extra deps: `lucide-react`, `@supabase/supabase-js`.

## RULES — READ BEFORE EVERY FILE

1. The site is **editorial and quiet** — it must feel like a premium print magazine, not a startup template. No neon, no glassmorphism, no mesh gradients, no dark dev-tool sections.
2. Display headlines are ALWAYS light weight (300). Never bold a headline.
3. The ONLY CTA color is near-black ink. Never a green or orange button.
4. Brand green #2C5F2E appears only as small accents: logo, active nav state, checkmarks, tiny labels — plus the hero H1 headline, which is set in brand green as the one deliberate exception. Never as a surface or button fill.
5. Pastel gradient orbs are pure atmosphere behind content — never button fills, never text colors.
6. Every image is a named placeholder the owner will replace with real photos. Never generate or hotlink stock photos.
7. Mobile-first. Test every section at 375px and 1280px. Must be flawless on both.
8. Marketing claims must stay defensible: never say "the only calorie app in Kenya/Africa." The "Kenya's first AI calorie tracker built on official Kenyan nutrition data (KFCT)" line is not currently required on-page (the hero leads with the physical-transformation promise instead) — but if it's reintroduced anywhere, it must use this exact phrasing.
9. Site must stay fast on entry-level Android phones: lazy-load all images below the fold, no animation libraries, CSS transitions only, total JS bundle small.
10. **There is NO free tier.** Three paid plans only (Weekly KES 299 / $2.29 no trial · Monthly KES 799 / $5.99 3-day trial · Yearly KES 4,999 / $38.99 ≈KES 417/mo 3-day trial, saves ~48% KES / ~46% USD vs monthly). "Free" wording refers only to the free download + 3-day trial — never claim a free plan exists.
    - **Plans are NOT identical.** Every plan unlocks the whole app, but daily limits and a few extras differ — AI food & label scans 14/40/80 per day, barcode 20/60/100, voice logs 5/15/30, Rixi coach messages 30/75/150, food history 14 days/90 days/full, and PDF nutrition reports + Health Connect sync on Monthly and Yearly only. Never write "unlimited" anything, and never claim all plans are the same.
    - **Billing is Google Play only.** No M-Pesa STK push, no direct card payment — Play policy requires Play Billing for in-app subscriptions. Cancellation, plan changes and refunds all happen in Google Play.
    - These numbers mirror the app's `lib/core/constants/subscription_constants.dart`; the app is the source of truth. Prices and limits live in `src/config.js` — if you change `kes` or `usd` on any plan, recompute the `desc`/`note`/`noteUsd` savings text, the limits table in `public/terms/index.html`, and this rule to match; don't let them drift out of sync.

## DESIGN SYSTEM (Calurix Editorial)

### Colors
| Token | Hex | Use |
|---|---|---|
| canvas | #f5f5f5 | Page background |
| canvas-soft | #fafafa | Alternating section bands |
| surface-card | #ffffff | Cards |
| surface-strong | #f0efed | Badges, icon plates |
| ink | #0c0a09 | Headlines, primary text |
| primary | #292524 | CTA pill background |
| primary-active | #0c0a09 | CTA press state |
| body | #4e4e4e | Running text |
| muted | #777169 | Subtitles, captions |
| hairline | #e7e5e4 | 1px card borders / dividers |
| hairline-strong | #d6d3d1 | Input borders, outline buttons |
| brand-green | #2C5F2E | Small accents ONLY (logo, checks, active states) |
| gradient-mint | #a7e5d3 | Atmospheric orb |
| gradient-peach | #f4c5a8 | Atmospheric orb |
| gradient-lavender | #c8b8e0 | Atmospheric orb |
| gradient-sky | #a8c8e8 | Atmospheric orb |

Macro colors (#FF6B35 calories, #E53935 protein, #FB8C00 carbs, #1E88E5 fats, #29B6F6 water) may appear ONLY inside phone-mockup graphics and stat visualizations — never in site chrome.

### Typography
- Display font: **EB Garamond**, weight 300, via Google Fonts. Body font: **Inter**, weights 400/500/600.
- display-mega: 64px / 300 / line-height 1.05 / letter-spacing -1.92px (hero h1; 36px on mobile)
- display-xl: 48px / 300 / -0.96px (section heroes; 32px mobile)
- display-lg: 36px / 300 / -0.36px (section heads; 28px mobile)
- display-sm: 24px / 300 (card group titles)
- title-md: 20px / Inter 500 (card titles)
- body-md: 16px / Inter 400 / letter-spacing +0.16px (default body)
- caption-uppercase: 12px / Inter 600 / +0.96px tracking, uppercase (section eyebrow labels)
- button: 15px / Inter 500

### Components
- **button-primary**: ink #292524 pill (border-radius 9999px), white text, 15px/500, padding 10px 20px, height 44px minimum.
- **button-outline**: transparent pill, 1px #d6d3d1 border, ink text.
- **feature-card**: white, border-radius 16px, 1px hairline border, padding 24px, hover shadow `0 4px 16px rgba(0,0,0,0.04)`.
- **gradient-orb-card**: #fafafa, border-radius 24px, padding 32px, one soft radial pastel orb behind centered copy.
- **badge-pill**: #f0efed pill, caption-uppercase text.
- **text-input**: white, 8px radius, 1px #d6d3d1 border, height 44px; focus = 2px ink border.
- Section rhythm: 96px vertical padding (64px mobile). Max content width 1200px, centered.
- Atmospheric orbs: large soft radial gradients (mint/peach/lavender/sky) with heavy blur, behind hero and section heads, drifting slowly via CSS keyframes (transform only, 20s+, subtle).

### Responsive
- <640px: hero 36px, all grids 1-up, hamburger nav, sticky bottom download bar appears after scrolling past hero.
- 640–1024px: grids 2-up, hero 48px.
- >1024px: grids 3-up, hero 64px, nav full.
- All tap targets ≥44px.

## IMAGE SYSTEM

`<ImagePlaceholder name="..." ratio="..." label="..."/>`: a #f0efed block with 1px dashed #d6d3d1 border, correct aspect ratio, centered lucide `Image` icon, and the exact filename it expects (e.g. `assets/images/hero-phone.png`). When the real file exists in `public/assets/images/`, render the image instead automatically (onError fallback to placeholder). Prefer this component over a raw `<img>` for any image that might still be a placeholder — it's the only thing giving a graceful fallback instead of a broken-image icon.

Once a section's real photos are locked in and rendered via a plain `<img>` (Hero, Founder, FinalCta, Testimonials currently do this), these are the actual filenames in use — keep this list in sync with `public/assets/images/` rather than the other way around:

- `hero-phone.png`, `hero-phone-2.png` — dual phone mockup in the hero (front: food-scan screen, behind: results screen, ratio ~9:19 each)
- `scan-demo.png` — photo being snapped of a Kenyan plate (4:3)
- `food-ugali.jpg`, `food-nyamachoma.jpg`, `food-pilau.jpg`, `food-chapati.jpg`, `food-mandazi.jpg`, `food-sukumawiki.jpg` — square food cards (1:1)
- `founder-1.png` — single founder photo (ratio ~3:4); there is no `founder-2` anymore
- `app-home.png`, `app-results.png`, `app-progress.png` — app screenshots (9:19)
- `testimonial-natasha.png`, `testimonial-benard.png`, `testimonial-sheila.png` — full review-card screenshots (real named reviewers), rendered image-only with no separate quote/name markup — keep filenames matched to the reviewer's name if more are added
- `mascot.png` — full red-panda illustration (landscape scene, not pre-cropped)
- `favicon-mascot.png` — circular crop of the mascot's face, transparent outside the circle, used as the browser favicon (`index.html`'s `<link rel="icon">`). Regenerate this the same way (crop to a square around the face, apply a circular alpha mask) if `mascot.png` is ever replaced — don't point the favicon straight at a rectangular source image.
- `googleplay-badge.jpg` — official Google Play badge
- `og-cover.png` — Open Graph / social share cover

Real custom icons live in `public/assets/icons/`. Use these wherever they fit; fallback to lucide-react. NEVER use emojis as icons. NEVER draw generic inline-SVG blob icons.

## Lead capture

**Current state (app not yet on Play Store):** `PLAY_STORE_URL` in `src/config.js` is `'#'` and every Download CTA / Google Play badge just links to that placeholder — there is no waitlist modal wired up yet, so clicks currently do nothing useful. This is intentional and deferred until the app actually ships.

**Planned behavior once the app is close to launch:** while `PLAY_STORE_URL` is still empty, every Download CTA should open a waitlist modal (email → Supabase table `website_leads` via `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`) instead of linking to `#`. Once the Play Store listing goes live, set `PLAY_STORE_URL` and all CTAs link straight to it. Neither the modal nor the Supabase wiring exists in code yet — build it when asked, not proactively.
