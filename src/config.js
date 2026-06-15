// Single source of truth for site-wide constants.
// TODO: replace '#' with the real Play Store URL when the listing goes live.
export const PLAY_STORE_URL = '#'

export const CONTACT_EMAIL = 'willfordchurchill@gmail.com'
export const TIKTOK_URL = '{{TIKTOK_URL}}' // placeholder — replace with real TikTok URL

// Subscription pricing. There is NO free tier — three paid plans only.
export const PRICING = {
  weekly: {
    name: 'Weekly',
    desc: 'Pay as you go, week by week. No commitment, stop any time.',
    kes: 249,
    usd: 1.99,
    period: '/week',
    trial: null,
    note: 'Pay as you go',
  },
  monthly: {
    name: 'Monthly',
    desc: 'Start with a free 3-day trial. Renews monthly until you cancel.',
    kes: 799,
    usd: 5.99,
    period: '/month',
    trial: '3-day free trial',
    note: null,
  },
  yearly: {
    name: 'Yearly',
    desc: 'One payment covers the full year. Free 3-day trial, saves you KES 2,589 vs monthly.',
    kes: 6999,
    usd: 54.99,
    period: '/year',
    trial: '3-day free trial',
    note: '≈ KES 583/mo · Save 27%',
    noteUsd: '≈ $4.58/mo · Save 27%',
    featured: true,
  },
}

// Every plan unlocks the full app.
export const PLAN_FEATURES = [
  'Unlimited AI food photo scanning',
  'Unlimited barcode scanning',
  'Full Kenyan food database (252+ foods)',
  'Global database with 1M+ international foods',
  'Type or say your meal and it logs it',
  'Google Fit sync',
  'My Meals: save your usual combos',
  'My Foods: add your own recipes',
  'Saved scans history',
  'Unlimited macro charts and history',
  'Progress photos',
  'Water tracking',
  'Custom daily calorie goal',
]

// 4 key features shown on each pricing card.
export const PLAN_HIGHLIGHTS = [
  'Unlimited AI photo scanning',
  '252+ Kenyan foods and 1M+ global foods',
  'Barcode scanning, text and voice logging',
  'Macro charts, progress photos and water tracking',
]
