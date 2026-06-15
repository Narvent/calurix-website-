# CALURIX AI — WEBSITE MASTER PROMPT
Paste everything below the line into Claude Code (terminal, VS Code).
Fill in the {{PLACEHOLDERS}} first — search this file for `{{` to find them all.

---

You are building the official marketing website for **Calurix AI** — Kenya's first AI-powered calorie tracker built on official Kenyan nutrition data. This is a product marketing site only: it sells the outcome (reach your body goals faster), never the tech stack. Do NOT mention Flutter, Supabase, Gemini, FatSecret, or any architecture anywhere on the site.

## STEP 0 — PROJECT SETUP

1. Create the folder `C:\Users\Churchill\Desktop\calurix-website` and scaffold a **Vite + React + Tailwind CSS** project inside it.
2. Single-page site (`App.jsx` composed of section components in `src/sections/`), plus `src/components/` for shared UI.
3. Install only: `lucide-react` (icons), `@supabase/supabase-js` (waitlist/email capture). Nothing else.
4. Copy all icons from `C:\Users\Churchill\Documents\calurix waitlist landing page\calurix wailist icons` into `public/assets/icons/`. Use these real icons wherever they fit. Where no custom icon exists, use **lucide-react** icons. NEVER use emojis as icons. NEVER draw generic inline-SVG blob icons.
5. Create `public/assets/images/` and a reusable `<ImagePlaceholder>` component (see IMAGE SYSTEM below).
6. Before writing any section, create `CLAUDE.md` at the project root containing the DESIGN SYSTEM, RULES, and IMAGE SYSTEM sections of this prompt verbatim, so every future session keeps the same rules.

## RULES — READ BEFORE EVERY FILE

1. The site is **editorial and quiet** — it must feel like a premium print magazine, not a startup template. No neon, no glassmorphism, no mesh gradients, no dark dev-tool sections.
2. Display headlines are ALWAYS light weight (300). Never bold a headline.
3. The ONLY CTA color is near-black ink. Never a green or orange button.
4. Brand green #2C5F2E appears only as small accents: logo, active nav state, checkmarks, tiny labels. Never as a surface or button fill.
5. Pastel gradient orbs are pure atmosphere behind content — never button fills, never text colors.
6. Every image is a named placeholder the owner will replace with real photos. Never generate or hotlink stock photos.
7. Mobile-first. Test every section at 375px and 1280px. Must be flawless on both.
8. Marketing claims must stay defensible: say "Kenya's first AI calorie tracker built on official Kenyan nutrition data (KFCT)" — never "the only calorie app in Kenya/Africa."
9. Site must stay fast on entry-level Android phones: lazy-load all images below the fold, no animation libraries, CSS transitions only, total JS bundle small.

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

Create `<ImagePlaceholder name="..." ratio="..." label="..."/>`: a #f0efed block with 1px dashed #d6d3d1 border, correct aspect ratio, centered lucide `Image` icon, and the exact filename it expects (e.g. `assets/images/hero-phone.png`). When the real file exists in `public/assets/images/`, render the image instead automatically (onError fallback to placeholder). Required images — use exactly these names:

- `hero-phone.png` — phone mockup, food-scan screen (ratio 9:19)
- `scan-demo.png` — photo being snapped of a Kenyan plate (4:3)
- `food-ugali.jpg`, `food-nyamachoma.jpg`, `food-pilau.jpg`, `food-chapati.jpg`, `food-mandazi.jpg`, `food-sukumawiki.jpg` — square food cards (1:1)
- `founder-1.jpg`, `founder-2.jpg` — founder physique/lifestyle shots (3:4)
- `app-home.png`, `app-results.png`, `app-progress.png` — app screenshots (9:19)
- `testimonial-1.jpg` … `testimonial-4.jpg` — user avatars (1:1)
- `mascot.png` — red panda mascot (transparent PNG)
- `googleplay-badge.png` — official Google Play badge

## PAGE STRUCTURE — BUILD IN THIS ORDER

### 1. Nav
Sticky, canvas background, 64px. Left: mascot 28px + "Calurix AI" wordmark (Inter 600, ink). Center links: Why Calurix · How it works · Kenyan foods · Pricing · FAQ (smooth-scroll anchors). Right: ink pill "Get the app". Hamburger below 768px with slide-down menu.

### 2. Hero (canvas, mint+peach orbs behind headline)
- Eyebrow badge-pill: "KENYA'S FIRST AI CALORIE TRACKER"
- H1 (display-mega, EB Garamond 300): "Reach your body goals faster. Just snap a photo."
- Sub (body, max 540px): "Calurix AI looks at your plate — ugali, nyama choma, pilau, anything — and instantly calculates your calories, protein, carbs and fat. No searching. No guessing. No giving up."
- CTAs: ink pill "Download for Android" + outline pill "See how it works". Below: muted caption "Free to start · Built for Kenyan foods · iOS coming soon".
- Right (desktop) / below (mobile): `hero-phone.png` placeholder, slightly rotated, soft shadow.

### 3. Pain section — "Sound familiar?" (canvas-soft band)
Eyebrow: "THE PROBLEM". Head (display-lg): "Tracking food shouldn't feel like a second job." Three feature-cards, each led by a real icon:
1. **"Logging takes forever."** Searching, weighing and typing every ingredient turns one meal into five minutes of data entry. It's why 4 out of 5 people who start tracking quit.
2. **"Global apps don't know our food."** MyFitnessPal has never heard of mukimo. You end up logging 'cornmeal porridge' for ugali and guessing the rest — so your numbers are fiction.
3. **"Portion sizes are a guessing game."** One person's chapati is 150 calories, another's is 300. Hidden oil alone can double a meal. Eyeballing it quietly wrecks your progress.

### 4. Solution — "How it works" (canvas, lavender orb)
Eyebrow: "THE FIX". Head: "Snap. We calculate. You progress." Three numbered steps in a row (1-up mobile): Snap a photo (camera icon, `scan-demo.png`) → AI identifies your meal & portions → Calories + macros logged in seconds (`app-results.png`). Caption under step 2: "Trained on Kenyan dishes using the official Kenya Food Composition Tables."

### 5. Kenyan foods band (canvas-soft)
Eyebrow: "MADE FOR OUR PLATES". Head: "From ugali to nyama choma — we already know it." 6-card grid (3-up desktop, 2-up mobile) of the food images, each card showing the food name + a real kcal-per-serving figure styled like an app result chip (use macro colors inside the chip only). Closing line: "Plus international foods, packaged snacks and barcode scanning for everything in the supermarket."

### 6. Features grid (canvas)
Head: "Everything you need. Nothing you'll ignore." 6 feature-cards with real icons from `public/assets/icons/` (fallback lucide): Photo scanning · Barcode scanner · Describe your meal (just type 'pilau na kachumbari') · Hydration & weight tracking · Streaks and milestones · Progress dashboard. One-sentence benefit copy each — outcomes, not tech.

### 7. Founder band (canvas-soft, peach orb)
Eyebrow: "WHY WE BUILT THIS". Head: "Built in Kenya. Held to a world standard." Split layout: `founder-1.jpg` + `founder-2.jpg` stacked/offset left, copy right: a short first-person paragraph about building physique goals through tracking, frustration that no serious tool existed for Kenyan food, and the commitment to international-quality software made at home. End with signature line "— Churchill, Founder". {{FOUNDER_PARAGRAPH — replace with your own words, 60–90 words}}

### 8. Testimonials (canvas)
Head: "Early users are already seeing it work." 4 testimonial-cards (avatar placeholder, name, quote). Use `{{TESTIMONIAL_1..4}}` placeholder quotes marked clearly as placeholders — owner will replace with real beta feedback. Do not invent fake named reviews.

### 9. Pricing (canvas-soft) — id="pricing"
Head: "Start free. Upgrade when you're serious." Currency toggle pill: **KES | USD** (state-driven, KES default). Two pricing-tier cards:
- **Free** — ink on white: {{FREE_TIER_LIMITS — e.g. X photo scans/day, manual logging, hydration tracking}}. Outline CTA "Download free".
- **Calurix Pro** — featured card inverted (ink #0c0a09 background, white text): unlimited AI scans, barcode, describe-your-meal, full progress analytics. Price: {{PRO_MONTHLY_KES}}/mo · {{PRO_YEARLY_KES}}/yr (and {{PRO_MONTHLY_USD}} / {{PRO_YEARLY_USD}} when toggled). Caption: "Pay with M-Pesa or card." Ink-on-white pill CTA "Go Pro".
Green checkmark list items (the one allowed green accent).

### 10. FAQ (canvas) — id="faq"
Accordion (CSS/React, no library), hairline dividers: How accurate is the photo scanning? · Does it work with mixed Kenyan dishes? · Do I need internet? · How do I pay — M-Pesa? · Is my data private? · When is iOS coming? Write honest, confident answers; accuracy answer must mention estimates improve with portion confirmation (never claim perfection).

### 11. Final CTA band (canvas, all four orbs faint)
Display-lg: "Your body goals are one photo away." Ink pill "Download Calurix AI" + `googleplay-badge.png`. Caption: "Free to download · Android today, iOS soon."

### 12. Footer
Canvas, hairline top border. Columns: logo+mascot+one-liner · Product (anchors) · Company (Contact mailto {{CONTACT_EMAIL}}, Instagram {{IG_URL}}, TikTok {{TIKTOK_URL}}) · Legal (Privacy Policy, Terms — link to `/privacy.html`, `/terms.html` stub pages, create them with placeholder copy). "© 2026 Calurix AI. Made in Kenya 🇰🇪" (flag allowed here only).

### 13. Sticky mobile download bar
Below 768px, after scrolling past hero: fixed bottom bar, white, hairline top border — mascot 24px, "Calurix AI — track with a photo", ink pill "Get app". Dismissible (×).

## WAITLIST / LEAD CAPTURE
The Play Store listing may not be live yet. Every "Download" CTA opens a small modal: "Be first in line" — email input + ink pill "Notify me", saving to a Supabase table `website_leads` (columns: id, email, created_at, source_section). Use env vars `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from `.env` (create `.env.example`). On success: "You're on the list 🎉 We'll email you the download link." When the app goes live, the modal is swapped for the real Play Store URL via a single constant `PLAY_STORE_URL` in `src/config.js` — if that constant is non-empty, CTAs link straight to it instead of opening the modal.

## SEO & POLISH (do not skip)
- `index.html`: title "Calurix AI — Track Calories with a Photo | Kenya's AI Calorie Tracker", meta description focused on Kenyan foods + photo tracking, Open Graph + Twitter card tags (og:image `assets/images/og-cover.png` — add to image list), theme-color #f5f5f5, favicon from mascot.
- FAQ section: add JSON-LD FAQPage schema.
- All images `loading="lazy"` except hero. Explicit width/height to prevent layout shift.
- Semantic HTML (header/main/section/footer), alt text on every image, visible focus states, AA contrast.
- Smooth-scroll for anchor links; respect `prefers-reduced-motion` (disable orb drift).

## VERIFICATION CHECKLIST — run before declaring done
1. `npm run build` passes with zero errors.
2. View at 375px and 1280px: no horizontal scroll, no overlapping text, hero readable, nav works, accordion works, currency toggle works, modal opens and validates email.
3. Confirm zero emojis used as icons, zero bold display headlines, zero green/orange buttons.
4. Confirm no mention of Flutter/Supabase/Gemini/FatSecret anywhere in visible site copy.
5. List every `{{PLACEHOLDER}}` still unfilled so the owner can supply values.

Build section by section in the order above. After each section, show me a summary of what was created before moving to the next.
