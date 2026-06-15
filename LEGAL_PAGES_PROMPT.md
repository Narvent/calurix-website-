# CALURIX AI — LEGAL PAGES PROMPT
Paste into Claude Code in the website project. Builds the Privacy Policy, Terms of Use, and Account Deletion pages with the full text below.

---

You are adding three static legal pages to the Calurix AI website. Read CLAUDE.md and follow its design system. Build them as plain pre-rendered HTML (like the blog approach): `public/privacy/index.html`, `public/terms/index.html`, `public/delete-account/index.html`. Google Play requires the privacy policy at a public, non-PDF URL and an account-deletion path available outside the app — these pages satisfy both.

Page design: simplified nav (logo + Home + ink pill "Get the app"), single 720px column, EB Garamond 300 for the H1 and section heads, Inter body, hairline dividers between sections, canvas background, site footer. Add Privacy Policy, Terms of Use and Delete Account links to the main site footer's Legal column (replacing the stubs). Each page gets `<title>`, meta description, and canonical tag.

Use the exact text below. Replace nothing except the {{...}} tokens, which the owner will finalize. Set "Last updated" to the build date.

============================================================
# PAGE 1 — PRIVACY POLICY (/privacy/)
============================================================

# Privacy Policy

Last updated: {{DATE}}

Calurix AI ("Calurix", "we", "us") is operated by {{LEGAL_ENTITY — currently: Churchill Omariba, trading as Calurix AI; replace with registered company name once incorporated}}, based in Kenya. This policy explains what personal data we collect through the Calurix AI mobile application and this website, why we collect it, and the rights you have over it. We process personal data in accordance with the Kenya Data Protection Act, 2019.

Questions or requests: **willfordchurchill@gmail.com**

## 1. What we collect

**Account information.** Your email address, name (if provided), and authentication details when you create an account.

**Health and body data.** During onboarding and use you may provide your age, sex, height, weight, target weight, activity level and body goals. We use these to calculate your personal calorie and nutrient targets. This is sensitive personal data under Kenyan law and we only process it with your explicit consent, which you give during onboarding and may withdraw at any time by deleting your account.

**Food logs and meal photos.** When you snap or upload a photo of your food, the image is analyzed by our AI systems to identify the meal and estimate its nutrition. Photos are stored in your personal food log so you can see your meal history. Your food logs — including photos, food names, portions, calories and macros — are visible only to you.

**Hydration, weight and progress entries.** Water intake, weigh-ins, streaks and milestones you record in the app.

**Payment information.** If you subscribe to Calurix Pro, payments are processed by Google Play or by M-Pesa. We never see or store your card number, M-Pesa PIN or full payment credentials. We receive only confirmation of payment, the subscription type, and a transaction reference.

**Device and usage data.** Device model, operating system version, app version, crash reports, and anonymous usage statistics that help us fix bugs and improve the app.

**Website data.** If you join our mailing list we store the email address you submit and the page section you signed up from.

## 2. How we use your data

We use your data to provide the service: analyzing your meal photos, calculating your targets, storing your logs, and showing your progress. We use aggregated, de-identified usage data to improve our food recognition and the app generally. We use your email to send service messages (account, security, payment) and — only if you opt in — product updates. We do not sell your personal data to anyone, and we do not show third-party advertising in the app.

## 3. AI processing

Meal photos and meal descriptions are processed by automated AI systems to identify food and estimate nutrition. This processing happens on secure cloud infrastructure. Photos are used to generate your results and stored in your food log; they are not used to identify you and are not shared publicly. Nutrition results are estimates produced by AI and food-composition databases, not measured laboratory values.

## 4. Who we share data with

We share data only with the service providers needed to run Calurix: cloud hosting and database providers, AI image-analysis providers, payment processors (Google Play, M-Pesa), and crash/analytics tools. Each provider processes data only on our instructions. Some providers store data on servers outside Kenya; where data leaves Kenya we ensure the destination provides adequate safeguards as required by the Data Protection Act. We may disclose data if required by law, court order, or to protect the safety of users.

## 5. How long we keep it

Your data stays in your account for as long as the account exists. When you delete your account, your personal data — including profile, health data, food logs and photos — is permanently deleted from our systems within 30 days, except for minimal records we must keep for legal, tax or fraud-prevention reasons. Mailing-list emails are kept until you unsubscribe.

## 6. Deleting your account and data

You can delete your account at any time inside the app (Profile → Settings → Delete Account) or by visiting our [Delete Account](/delete-account/) page or emailing willfordchurchill@gmail.com from your registered email address. Deletion removes your account and associated data as described above.

## 7. Children

Calurix is available to users aged 13 and above. Users aged 13–17 may only use Calurix with the consent of a parent or guardian, which we ask them to confirm during onboarding. We do not knowingly collect data from children under 13; if you believe a child under 13 has created an account, contact us and we will delete it. Calorie and weight tracking is not suitable for everyone — see the health notice in our Terms of Use.
<!-- OWNER NOTE (not rendered): flipping to 18+ later = replace this paragraph with: "Calurix is intended for users aged 18 and above. We do not knowingly collect personal data from anyone under 18." -->

## 8. Your rights

Under the Kenya Data Protection Act, 2019 you have the right to be told how your data is used; to access the data we hold about you; to correct inaccurate data; to delete your data; to object to or restrict processing; to data portability; and to withdraw consent at any time. To exercise any of these, email willfordchurchill@gmail.com. If you are unsatisfied with our response, you may lodge a complaint with the Office of the Data Protection Commissioner (ODPC), Kenya — www.odpc.go.ke.

## 9. Security

We protect your data with encryption in transit, access controls, and industry-standard cloud security. No system is perfectly secure; if a breach affects your personal data we will notify you and the ODPC as the law requires.

## 10. Website cookies

This website uses only essential cookies and privacy-respecting analytics to understand visits. We do not use advertising cookies or cross-site tracking.

## 11. Changes to this policy

We may update this policy as the product evolves. Material changes will be announced in the app or by email. The "Last updated" date at the top always reflects the current version.

============================================================
# PAGE 2 — TERMS OF USE (/terms/)
============================================================

# Terms of Use

Last updated: {{DATE}}

These terms are an agreement between you and {{LEGAL_ENTITY — currently: Churchill Omariba, trading as Calurix AI}} ("Calurix", "we"). By creating an account or using the Calurix AI app or this website, you accept these terms. If you do not agree, do not use the service.

## 1. The service

Calurix AI is a nutrition and weight-management tracking tool. It uses AI to identify food from photos, descriptions and barcodes, estimates calories and nutrients using food-composition data (including the Kenya Food Composition Tables), and helps you track meals, hydration, weight and progress toward your goals.

## 2. Not medical advice — important health notice

Calurix provides **estimates and general wellness information only**. It is not a medical device, does not provide medical or dietetic advice, and is no substitute for a doctor, clinical nutritionist or other qualified health professional. Calorie and nutrient figures are AI-generated estimates and can be wrong. Always consult a professional before making significant changes to your diet, especially if you are pregnant, breastfeeding, underage, have diabetes or any medical condition, or have a history of disordered eating. **If tracking food makes you anxious or harms your relationship with eating, stop using the app and seek support.** Calurix is not designed for the treatment of any condition, including eating disorders.

## 3. Eligibility and accounts

You must be at least 13 years old to use Calurix. If you are between 13 and 17, you may only use Calurix with the consent of a parent or guardian. You are responsible for keeping your login credentials secure and for all activity on your account. You must provide accurate information — your targets depend on it.

## 4. Free tier and Calurix Pro

The free tier gives you {{FREE_TIER_LIMITS}}. Calurix Pro is a paid subscription ({{PRO_MONTHLY_KES}}/month or {{PRO_YEARLY_KES}}/year, or the equivalent shown in your local currency) unlocking unlimited AI scans and premium features. Subscriptions are billed through Google Play or M-Pesa, renew automatically until cancelled, and can be cancelled anytime — cancellation stops the next renewal but does not refund the current period. Refunds follow Google Play's refund policy for Play purchases; for M-Pesa subscription payments, contact us at willfordchurchill@gmail.com within 48 hours of an erroneous charge. Prices may change; we will notify you before any change affects you.

## 5. Your content

You keep ownership of the photos and data you submit. You grant us a limited licence to store and process them solely to provide the service (including AI analysis) as described in our Privacy Policy. You confirm that the content you upload is yours and does not violate anyone's rights.

## 6. Acceptable use

You agree not to: reverse-engineer, copy or resell the app or its food database; use automated tools to scrape or overload the service; upload unlawful or harmful content; misrepresent your identity; or use Calurix where its estimates could cause harm if wrong (e.g. clinical dosing decisions).

## 7. Intellectual property

The Calurix name, logo, mascot, app, website, design and content are our property and protected by law. These terms grant you a personal, non-transferable licence to use the app for your own tracking — nothing more.

## 8. Disclaimers and limitation of liability

The service is provided "as is" and "as available". To the fullest extent permitted by Kenyan law, we disclaim warranties of accuracy, fitness for a particular purpose and uninterrupted availability, and we are not liable for indirect or consequential losses, or for decisions you make based on the app's estimates. Our total liability for any claim is limited to the amount you paid us in the 12 months before the claim arose. Nothing in these terms limits liability that cannot lawfully be limited.

## 9. Termination

You may stop using Calurix and delete your account at any time. We may suspend or terminate accounts that violate these terms or harm the service, and may discontinue features with reasonable notice.

## 10. Governing law

These terms are governed by the laws of Kenya. Disputes are subject to the jurisdiction of the Kenyan courts, after a good-faith attempt to resolve the matter with us directly.

## 11. Changes

We may update these terms; material changes will be announced in the app or by email. Continuing to use Calurix after changes take effect means you accept them.

## 12. Contact

{{LEGAL_ENTITY}} · Nairobi, Kenya · willfordchurchill@gmail.com · TikTok: {{TIKTOK_HANDLE}}

============================================================
# PAGE 3 — DELETE ACCOUNT (/delete-account/)
============================================================

# Delete your Calurix account

H1 + short page (Google Play requires an account-deletion path reachable outside the app):

"You can delete your Calurix AI account and all associated data in two ways:

**In the app:** Profile → Settings → Delete Account. This is immediate.

**By email:** Send a request to willfordchurchill@gmail.com from the email address linked to your account, with the subject 'Delete my account'. We will confirm and complete deletion within 30 days.

Deletion permanently removes your profile, health data, food logs, meal photos and progress history. Active subscriptions should be cancelled in Google Play or M-Pesa first — deleting your account does not automatically cancel a Play subscription."

============================================================
# FOOTER UPDATE
============================================================

In the main site footer Legal column, link: Privacy Policy → /privacy/ · Terms of Use → /terms/ · Delete Account → /delete-account/. Remove the old stub files if they exist. In the Company column, remove Instagram, keep Contact (mailto:willfordchurchill@gmail.com) and TikTok ({{TIKTOK_HANDLE}} URL).

## VERIFICATION
1. All three pages open directly with JavaScript disabled, match the design system, and are mobile-clean at 375px.
2. Footer links resolve. No remaining stub pages.
3. List all {{...}} tokens still unfilled at the end.
