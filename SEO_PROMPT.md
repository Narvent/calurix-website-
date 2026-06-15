# CALURIX AI — SEO EXPANSION PROMPT
Paste this into Claude Code ONLY AFTER the main website build is complete and `npm run build` passes.
It adds the SEO layer: technical files, a blog engine, and the first 10 articles targeting real Kenyan searches.

---

You are adding SEO infrastructure to the finished Calurix AI website. Read CLAUDE.md first and follow every design rule in it — the blog must look like the same editorial magazine as the main site. Do not redesign or modify existing sections except where this prompt explicitly says so.

## PART 1 — TECHNICAL SEO FILES

1. `public/robots.txt`:
   ```
   User-agent: *
   Allow: /
   Sitemap: https://{{DOMAIN}}/sitemap.xml
   ```
2. `public/sitemap.xml` — list the homepage, privacy, terms, /blog/ index, and every blog article. Update it every time an article is added.
3. Add `<link rel="canonical">` to every page (homepage and each blog page, pointing to its own clean URL on https://{{DOMAIN}}).
4. Homepage `index.html` JSON-LD: add `SoftwareApplication` schema (name: Calurix AI, applicationCategory: HealthApplication, operatingSystem: Android, offers: free) alongside the existing FAQPage schema.
5. Keyword pass on the landing page copy (light touch — do not change the design or headline style): the phrases "calorie tracker in Kenya", "weight loss app", and "M-Pesa" must each appear naturally at least once in visible body copy. Suggested spots: hero sub-line, pricing caption, FAQ answers.

## PART 2 — BLOG ENGINE (static HTML, not React)

The blog must be plain pre-rendered HTML so Google and AI search engines can read it with zero JavaScript. Build it like this:

1. Create `public/blog/` containing an `index.html` (article listing) and one folder per article (`public/blog/calories-in-chapati/index.html` etc.) so URLs are clean: `/blog/calories-in-chapati/`.
2. Create one shared stylesheet `public/blog/blog.css` implementing the design system from CLAUDE.md (canvas #f5f5f5, EB Garamond 300 display, Inter body, hairlines, ink links, max 720px article column, generous whitespace). No React, no build step needed for these pages.
3. Every article page must include:
   - The site nav (simplified static version: logo + "Home" + "Blog" + ink pill "Get the app" linking to /#pricing) and the site footer.
   - `<title>` under 60 chars containing the target keyword; meta description under 155 chars.
   - The direct answer to the title question in the FIRST paragraph, within 50 words (this is what Google AI Overviews quote).
   - A clean HTML `<table>` of nutrition values where relevant (tables get cited by AI search).
   - "Data source: Kenya Food Composition Tables (KFCT)" attribution line.
   - Author byline: "By Churchill — Founder, Calurix AI" with date (E-E-A-T signal).
   - JSON-LD `Article` schema + `FAQPage` schema for the 2–3 mini-FAQs at the end of each article.
   - One contextual CTA card mid-article and one at the end: "Stop calculating. Snap a photo instead — Calurix AI does this automatically." linking to the homepage. Editorial style, not a banner ad.
   - Internal links: each article links to at least 2 other articles.
4. Add a "Blog" link to the main site nav and footer (this is the one permitted change to existing components).

## PART 3 — THE FIRST 10 ARTICLES (write them all, fully)

Write each as a complete 700–1100 word article. Tone: knowledgeable Kenyan friend who trains — direct, factual, zero fluff, no AI-sounding filler. Use real KFCT/USDA-consistent nutrition figures; when figures vary by preparation, give a range and say why. Never invent precise numbers — if uncertain, state typical ranges.

1. `/blog/calories-in-chapati/` — "How Many Calories Are in One Chapati?" (target: "chapati calories")
2. `/blog/is-ugali-good-for-weight-loss/` — "Is Ugali Good for Weight Loss? An Honest Answer" (target: "ugali weight loss", "ugali calories")
3. `/blog/nyama-choma-calories/` — "Nyama Choma Calories: Goat vs Beef, With and Without Fat" (target: "nyama choma calories")
4. `/blog/pilau-vs-rice-calories/` — "Pilau vs Plain Rice: Which Has More Calories?" (target: "pilau calories")
5. `/blog/mandazi-calories/` — "Mandazi Calories: What One Mandazi Really Costs You" (target: "mandazi calories")
6. `/blog/best-calorie-tracking-app-kenya/` — "The Best Calorie Tracking Apps for Kenyans (2026 Honest Comparison)" (target: "calorie tracker Kenya", "weight loss app Kenya") — compare MyFitnessPal, Cal AI, Lose It and Calurix fairly; admit competitors' strengths; win on Kenyan food coverage. Fairness makes it credible and citable.
7. `/blog/how-to-count-calories-kenyan-diet/` — "How to Count Calories on a Kenyan Diet (Without Losing Your Mind)" (target: "how to count calories Kenya")
8. `/blog/githeri-calories-protein/` — "Githeri Nutrition: Calories and Protein in Kenya's Most Underrated Meal" (target: "githeri calories")
9. `/blog/protein-foods-kenya-muscle/` — "Cheap High-Protein Kenyan Foods for Building Muscle" (target: "high protein foods Kenya", "muscle building diet Kenya")
10. `/blog/sukuma-wiki-nutrition/` — "Sukuma Wiki Nutrition: Why It Earns a Place on Every Plate" (target: "sukuma wiki nutrition")

## PART 4 — OWNER ACTION LIST (output this for me at the end, do not automate)

Print a checklist of the manual steps I must do myself:
1. Buy the domain and set {{DOMAIN}} everywhere it appears.
2. Deploy (Vercel/Netlify), confirm HTTPS.
3. Create a Google Search Console account, verify the domain, submit sitemap.xml.
4. Set up Google Analytics 4 (or Plausible) and add the snippet to index.html and blog pages.
5. Share each article on TikTok/Instagram/WhatsApp when published — social signals accelerate indexing.
6. Pitch Techweez, Gadgets Africa, and Kenyan fitness creators for coverage/backlinks.
7. Publish 2–4 new articles per month — consistency beats volume.

## VERIFICATION
1. `npm run build` still passes; blog pages open directly with JS disabled.
2. Every blog page validates: one H1, title tag, meta description, canonical, Article + FAQPage schema (test with Google Rich Results mindset).
3. sitemap.xml lists all pages; robots.txt references it.
4. All internal links work; no orphan articles.
5. Blog visually matches the main site design system at 375px and 1280px.
