// Single source of truth for site-wide constants.
// TODO: replace '#' with the real Play Store URL when the listing goes live.
export const PLAY_STORE_URL = '#'

export const CONTACT_EMAIL = 'calurixai@gmail.com'
export const TIKTOK_URL = '{{TIKTOK_URL}}' // placeholder — replace with real TikTok URL

// Subscription pricing. There is NO free tier — three paid plans only.
// These MIRROR the app's plan catalog (lib/core/constants/subscription_constants.dart).
// If the app changes a price, a daily limit or a trial length, change it here too —
// and recompute the derived savings copy below.
export const PRICING = {
  weekly: {
    name: 'Weekly',
    desc: 'Pay as you go, week by week. No commitment, stop any time.',
    kes: 299,
    usd: 2.29,
    period: '/week',
    trial: null,
    note: 'Pay as you go',
    badge: null,
    highlights: [
      '14 AI food & label scans per day',
      '20 barcode scans per day',
      '5 voice logs per day',
      '30 Rixi coach messages per day',
      '14-day food history',
    ],
    excludes: ['PDF nutrition reports', 'Health Connect / Google Fit sync'],
  },
  monthly: {
    name: 'Monthly',
    desc: 'Start with a free 3-day trial. Renews monthly until you cancel.',
    kes: 799,
    usd: 5.99,
    period: '/month',
    trial: '3-day free trial',
    note: null,
    badge: 'Most popular',
    highlights: [
      '40 AI food & label scans per day',
      '60 barcode scans per day',
      '15 voice logs per day',
      '75 Rixi coach messages per day',
      '90-day food history',
      'PDF nutrition reports',
      'Health Connect / Google Fit sync',
    ],
    excludes: [],
  },
  yearly: {
    name: 'Yearly',
    // Savings are derived from the two prices above: 799 x 12 = 9,588 vs 4,999.
    desc: 'One payment covers the full year. Free 3-day trial, saves you KES 4,589 vs paying monthly.',
    kes: 4999,
    usd: 38.99,
    period: '/year',
    trial: '3-day free trial',
    note: '≈ KES 417/mo · Save 48%',
    noteUsd: '≈ $3.25/mo · Save 46%',
    badge: 'Best value',
    featured: true,
    highlights: [
      '80 AI food & label scans per day',
      '100 barcode scans per day',
      '30 voice logs per day',
      '150 Rixi coach messages per day',
      'Full food history',
      'PDF nutrition reports',
      'Health Connect / Google Fit sync',
    ],
    excludes: [],
  },
}

// Features every plan unlocks. Anything that differs by plan (daily limits, food
// history window, PDF reports, health sync) belongs in PRICING.highlights instead.
export const PLAN_FEATURES = [
  'AI food photo scanning',
  'Nutrition label scanning',
  'Barcode scanning',
  'Full Kenyan food database built on official KFCT data',
  'Global database with 1M+ international foods',
  'Type or say your meal and it logs it',
  'Rixi, your in-app AI nutrition coach',
  'My Meals: save your usual combos',
  'My Foods: add your own recipes',
  'Macro charts and daily breakdowns',
  'Progress photos',
  'Water tracking',
  'Streaks, badges and milestones',
  'Custom daily calorie goal',
]
