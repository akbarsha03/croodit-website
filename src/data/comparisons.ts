/**
 * The /compare cluster index. One source for the hub page, the cross-links at the foot
 * of each comparison page, and the competitor prices that appear on both the hub and the
 * children — so the three cannot drift.
 *
 * Only add a row to `competitors` when a real comparison page exists at that path.
 * Only add a row to `prices` when every figure has been read from the competitor's own
 * site on the date recorded in `verifiedDate` — never from a review site or directory.
 *
 * When a Competitor run refreshes a child page's prices, update the constants here in
 * the same PR. The hub and child pages both read from this file, so one edit updates
 * both surfaces.
 */
import { SITE } from "../site";

/* ------------------------------------------------------------------ */
/*  Verification log                                                   */
/* ------------------------------------------------------------------ */

/**
 * Every competitor figure below was last verified on this date, from the competitor's
 * own site. When re-verifying, update this date and the individual figures. Omit
 * anything that no longer checks out rather than guessing.
 */
export const verifiedDate = "2026-10-11";
export const verifiedHuman = "11 October 2026";

/* ------------------------------------------------------------------ */
/*  Competitor pricing — the single source of truth                    */
/* ------------------------------------------------------------------ */

export const vyapar = {
  name: "Vyapar",
  url: "https://vyaparapp.in",
  /**
   * Source: vyaparapp.in, its FAQ, and the live plans endpoint (api1.vyaparapp.in/api/ns/tp/plans,
   * devicePlatform=ANDROID). Re-read on `verified`: all seven plans below unchanged since 2026-10-11.
   * Vyapar has its own date because it was re-read later than the shared `verifiedDate`.
   */
  verified: "2026-11-02",
  verifiedHuman: "2 November 2026",
  /** Vyapar's homepage FAQ answer to "Is Vyapar a free billing software?", verbatim on `verified`. */
  freeQuote:
    "Yes, Vyapar is a free billing software for mobile users, which offers a lifetime free plan with basic features. It also offers a free trial version for desktop users.",
  freeDescription:
    'Free for life on mobile, with "essential billing features"; desktop is a free trial',
  androidSilverYearly: 699,
  androidGoldYearly: 799,
  desktopSilverYearly: 3799,
  /**
   * Full plan table, as read from the live plans endpoint.
   * [plan name, list price string, selling price string]
   */
  plans: [
    ["Silver, 1 year, Android", "₹1,199", "₹699"],
    ["Gold, 1 year, Android", "₹1,399", "₹799"],
    ["Silver, 1 year, Desktop", "₹6,399", "₹3,799"],
    ["Gold, 1 year, Desktop", "₹7,699", "₹4,099"],
    ["Silver, 1 year, Desktop + Mobile", "₹7,499", "₹4,399"],
    ["Gold, 1 year, Desktop + Mobile", "₹9,099", "₹4,799"],
    ["Silver, 3 years, Android", "₹2,599", "₹1,499"],
  ] as const,
  sendsReminder: "Vyapar sends automated WhatsApp reminders",
  usableToday: "Yes — Android, iOS, Windows and Mac",
} as const;

export const riffit = {
  name: "Riffit",
  url: "https://riffit.in",
  /**
   * Source: riffit.in/pricing on 2026-10-05, re-read unchanged on `verified`.
   * Monthly price is now ₹249. The annual rate is ₹199/mo billed yearly (₹2,388/year).
   * The blog and the pricing page now agree at ₹249/month.
   * Riffit has its own date because it was re-read later than the shared `verifiedDate`.
   */
  verified: "2026-10-21",
  verifiedHuman: "21 October 2026",
  freeDescription: "Free forever, 5 invoices a month and 5 active clients",
  proMonthly: 249,
  proYearly: 2388,
  /** The monthly-equivalent when billed annually. */
  proAnnualMonthly: 199,
  sendsReminder:
    "Riffit sends — email on the free plan, WhatsApp on Pro",
  usableToday: "Yes — a web app",
  /** Riffit Free tier features, read from riffit.in/pricing on 2026-10-05 and 2026-10-21. */
  freeFeatures: [
    "5 invoices a month (drafts count)",
    "5 active clients in total",
    "3 saved services",
    "WhatsApp invoice creation (short form in the chat)",
    "PDF invoices, with a Riffit watermark",
    "Unlimited quotations, client accepts online",
    "3 contracts lifetime, with e-signature and an audit trail",
    "Email delivery and email reminder on the due date only",
    "A reminder you send yourself, by email, once a day per document",
  ] as const,
  /** Riffit Pro tier features, read from riffit.in/pricing on 2026-10-05 and 2026-10-21. */
  proFeatures: [
    "Unlimited invoices, clients, contracts and saved services",
    "AI natural-language invoicing — describe the job in a sentence or a voice note (10 a day)",
    "No watermark, plus your logo, brand colour and fonts on PDFs",
    "Six PDF designs (Classic, Minimal, Poster, Bracket, Ink, Headline)",
    "WhatsApp delivery of invoices, quotes and contracts",
    "Full reminder schedule — before, on and after the due date, email and WhatsApp",
    "A reminder you send yourself, by email or WhatsApp, once a day per document",
    "Unlimited quotations with AI creation in WhatsApp",
  ] as const,
} as const;

export const fitqii = {
  name: "Fitqii",
  url: "https://fitqii.com",
  /** Source: fitqii.com on 2026-09-21, re-read unchanged on 2026-10-11. */
  freeClients: 25,
  proMonthly: 3749,
  proClients: 100,
  primeMonthly: 14999,
  businessFromMonthly: 15000,
  freeDescription: `Starter, free up to 25 clients`,
  sendsReminder: "Fitqii sends automated reminders",
  usableToday: "Yes — iOS and Android apps, plus a web dashboard",
  /**
   * Full plan table: [plan, price string, coverage string].
   * The solo-coach tier publishes no price — "Schedule a call".
   */
  plans: [
    ["Starter", "Free", "Up to 25 clients, on the Fitqii app"],
    ["Pro", "₹3,749/month", "Up to 100 clients, on the Fitqii app"],
    ["Prime", "₹14,999/month", "Up to 500 clients, custom branded app"],
    ["Unlimited", "Custom, on request", "Unlimited clients, custom branded app"],
    [
      "Fitqii for Business",
      "From ₹15,000/month",
      "A team of coaches: whitelabelled apps, API integration, priority support",
    ],
  ] as const,
  /** What Fitqii does that Croodit does not. */
  features: [
    "Workout plan builder and an exercise library",
    "Nutrition plan builder and a nutrition library",
    "Class and session scheduling, plus roster management",
    "Attendance tracking, for the trainer and the client",
    "Progress tracking, weekly goals, body composition calculators",
    "In-app chat, one-to-one and group, with session ratings and feedback",
    "Challenges, leaderboards and a FitBuddy feature for joint workouts",
    "Apple Health, Google Fit and Strava integration",
    "Customer analytics, reporting and a lead management system",
    "Payment management through a payment gateway you connect yourself",
  ] as const,
} as const;

/**
 * Bhar Do (2001 Labs) — the closest competitor: same buyer, same WhatsApp + UPI channel.
 * Source: bhardo.com, bhardo.com/founding, bhardo.com/for/tuition-teachers,
 * bhardo.com/for/fitness-trainers and bhardo.com/for/freelancers, read on `verified`.
 * Its own pages describe reminders two ways — "ready-made reminder cards … forward in one tap"
 * on the homepage and FAQ, and "Automated payment reminders on WhatsApp" / "Reminders go out
 * without you" in the plan list and profession pages — so the site quotes both, not a verdict.
 */
export const bhardo = {
  name: "Bhar Do",
  url: "https://bhardo.com",
  verified: "2026-11-27",
  verifiedHuman: "27 November 2026",
  freeClients: 3,
  freeInvoicesMonthly: 5,
  freeSessionsMonthly: 10,
  proMonthly: 399,
  trialDays: 14,
  /** Founding Member offer, first 50 seats: price locked for life. */
  foundingMonthly: 199,
  foundingYearly: 999,
  foundingSeats: 50,
  freeDescription: "Starter, free forever: 3 clients, 5 invoices and 10 sessions a month",
  sendsReminder:
    'You forward it. Bhar Do prepares "reminder cards" you forward in one tap; its plan list calls them "automated payment reminders"',
  usableToday: "Yes — it runs inside WhatsApp, so any phone with WhatsApp",
  /** Starter tier inclusions, read from bhardo.com#pricing on `verified`. */
  freeFeatures: [
    "10 sessions a month",
    "5 invoices a month",
    "Up to 3 clients",
    "WhatsApp sharing",
    "Payment tracking (\"Who owes me?\")",
  ] as const,
  /** Pro tier inclusions, read from bhardo.com#pricing and bhardo.com/founding on `verified`. */
  proFeatures: [
    "Unlimited sessions, invoices and clients",
    "Client booking page — share one link, clients pick a slot, sessions auto-log",
    "Monthly recurring billing — prepares the invoice every month, you forward it in one tap",
    "Automated payment reminders / ready-made reminder cards on WhatsApp",
    "Revenue analytics — earned, pending, and top clients or services",
    "UPI ID, QR code and bank details on every invoice",
    "Priority support",
  ] as const,
} as const;

/**
 * KhataStudio — attendance and fee management for coaching centres.
 * Source: khatastudio.com, read on `verified`. The app is free ("completely free to use,
 * no charges at all"). UPI fee collection via Razorpay payment links (UPI, cards,
 * netbanking). WhatsApp receipts and low-balance reminders are sent automatically under
 * the studio's name. Also does attendance with class-credit deduction, teacher payroll
 * via UPI, and P&L accounting with PDF exports.
 */
export const khatastudio = {
  name: "KhataStudio",
  url: "https://khatastudio.com",
  verified: "2026-11-06",
  verifiedHuman: "6 November 2026",
  freeDescription: "Completely free — no paid plan listed",
  sendsReminder:
    "KhataStudio sends. Parents get receipts and low-balance reminders on WhatsApp automatically, under the studio's name",
  usableToday: "Web app and Android APK. No iOS app yet",
  /** KhataStudio's FAQ: "Is KhataStudio really free?" — "Yes — the app is completely free to use. No charges at all." */
  freeQuote:
    "Yes — the app is completely free to use. No charges at all. We also help you in setup if needed, all for free.",
  /** Razorpay-powered: UPI, cards, netbanking. User adds their own UPI ID and payee name. */
  paymentMethod: "Razorpay payment links — UPI, cards, netbanking",
  /** Key features that Croodit does not have. */
  features: [
    "Attendance tracking with auto class-credit deduction",
    "Teacher payroll via UPI — per-class, percentage or fixed models",
    "P&L accounting with PDF export for taxation",
    "Batch management with student grouping",
    "WhatsApp receipts sent automatically under the studio name",
    "Low-balance reminders sent to parents automatically",
  ] as const,
} as const;

/**
 * Reminders by GroverHQ — tap-to-send Android reminder utility (WhatsApp, WhatsApp Business, SMS).
 * Source: groverhq.com/apps/reminders/ read on `verified`.
 * Free with a small banner ad; one-time Google Play in-app purchase removes ads (no subscription).
 * Android 8.0+ only ("There is no iPhone version"). Contacts and reminders stay on the phone;
 * no sign-up, CSV import, Google/file backup. Sends nothing automatically — opens chat so you tap Send.
 */
export const groverhq = {
  name: "Reminders by GroverHQ",
  url: "https://groverhq.com/apps/reminders/",
  verified: "2026-12-18",
  verifiedHuman: "18 December 2026",
  freeDescription: "Free on Google Play with a small banner ad; one-time purchase removes ads (no subscription)",
  sendsReminder:
    "You do. Opens WhatsApp, WhatsApp Business or SMS with the message written; you tap Send",
  usableToday: "Android 8.0+ on Google Play only — no iPhone version",
  features: [
    "Payment, fee, rent, instalment and renewal reminders with your UPI ID or payment link in the text",
    "Weekly, monthly, quarterly, half-yearly, yearly or one-time repeats",
    "Birthday, anniversary and festival greeting templates alongside payment reminders",
    "Add clients from phone contacts or bulk-import from a CSV spreadsheet",
    "No sign-up — contacts, amounts and reminders stay on your phone with Google or file backup",
    "One-time in-app purchase to remove banner ads, with no recurring subscription",
  ] as const,
} as const;

/**
 * Zoho Invoice (India) — email-first B2B and GST invoicing software.
 * Source: zoho.com/in/invoice/pricing/ read on `verified`.
 * ₹0 forever in India: up to 500 invoices/year, 2 users, 3 projects, "Powered by Zoho Invoice"
 * branding. Data retention policy: accounts inactive for over 180 days are scheduled for deletion
 * in the following 20 days (with prior notice). Supports GST-compliant invoices, GSTR-1 filing,
 * e-way bill delivery challans, quotes, recurring invoices, time tracking, expense logging,
 * customer portal, WhatsApp/email sharing, automated reminders, and UPI/cards/netbanking via
 * integrated payment gateways (e.g. Zoho Payments, Cashfree, Easebuzz).
 */
export const zohoInvoice = {
  name: "Zoho Invoice",
  url: "https://www.zoho.com/in/invoice/",
  verified: "2027-01-01",
  verifiedHuman: "1 January 2027",
  freeInvoicesYearly: 500,
  freeUsers: 2,
  freeProjects: 3,
  inactivityDays: 180,
  freeDescription:
    '₹0 forever in India — up to 500 invoices/year, 2 users and 3 projects ("Powered by Zoho Invoice" branding)',
  sendsReminder:
    "Zoho Invoice sends automated payment reminders (and supports email or WhatsApp sharing)",
  usableToday: "Yes — Web, Android, iOS, Windows and Mac",
  features: [
    "GST-compliant invoices, credit notes, quotes and e-way bill delivery challans",
    "Direct GSTR-1 filing and GSTR-3B export",
    "Up to 500 invoices/year, 2 users and 3 projects at ₹0 forever in India",
    "Self-service customer portal for clients to view invoices, quotes and payment history",
    "Time tracking, project billing, recurring invoices and business expense logging",
    "Online UPI, card and net banking collection via integrated payment gateways (Zoho Payments, Cashfree, Easebuzz)",
  ] as const,
} as const;

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/* ------------------------------------------------------------------ */
/*  Cluster index — one row per comparison page, like professions.ts   */
/* ------------------------------------------------------------------ */

export const comparisons = [
  {
    slug: "vyapar-alternative-for-trainers-and-coaches",
    href: "/vyapar-alternative-for-trainers-and-coaches",
    name: "Vyapar alternative for trainers and coaches",
    pole: "The inventory pole",
    blurb:
      "Vyapar is GST billing software built around items and stock. Read it if part of what you earn comes from things you sell off a shelf.",
    competitor: vyapar,
  },
  {
    slug: "croodit-vs-fitqii",
    href: "/croodit-vs-fitqii",
    name: "Croodit vs Fitqii",
    pole: "The practice-management pole",
    blurb:
      "Fitqii runs a fitness practice — workout and nutrition plans, attendance, chat, progress — and collects fees inside its own app. Read it if you write individual programmes.",
    competitor: fitqii,
  },
  {
    slug: "croodit-vs-riffit",
    href: "/croodit-vs-riffit",
    name: "Croodit vs Riffit",
    pole: "The project-work pole",
    blurb:
      "Riffit is WhatsApp invoicing for freelancers, with quotations and e-signed contracts. Read it if every job is quoted, signed and priced differently.",
    competitor: riffit,
  },
  {
    slug: "croodit-vs-khatastudio",
    href: "/croodit-vs-khatastudio",
    name: "Croodit vs KhataStudio",
    pole: "The class-management pole",
    blurb:
      "KhataStudio is free attendance and fee management for coaching centres — batches, teacher payroll and P&L. Read it if you run a multi-teacher academy, not a solo practice.",
    competitor: khatastudio,
  },
  {
    slug: "croodit-vs-bhar-do",
    href: "/croodit-vs-bhar-do",
    name: "Croodit vs Bhar Do",
    pole: "The WhatsApp-chat pole",
    blurb:
      "Bhar Do is an AI invoicing assistant inside WhatsApp for tutors and trainers — type a session in Hinglish, get a PDF with your UPI QR, plus a client booking page. Read it if you log sessions in a chat rather than on a roster.",
    competitor: bhardo,
  },
  {
    slug: "croodit-vs-reminders-by-groverhq",
    href: "/croodit-vs-reminders-by-groverhq",
    name: "Croodit vs Reminders by GroverHQ",
    pole: "The reminder-utility pole",
    blurb:
      "Reminders by GroverHQ is a free, ad-supported Android utility for tap-to-send WhatsApp and SMS payment reminders — no sign-up, CSV import, and one-time ad removal. Read it if you only want scheduled text nudges without PDF invoices.",
    competitor: groverhq,
  },
  {
    slug: "croodit-vs-zoho-invoice",
    href: "/croodit-vs-zoho-invoice",
    name: "Croodit vs Zoho Invoice",
    pole: "The email-first B2B invoicing pole",
    blurb:
      "Zoho Invoice is ₹0 forever in India up to 500 invoices a year, with GST filing, client portals, time tracking and iOS/Android/Web apps. Read it if you invoice companies or want a free B2B suite.",
    competitor: zohoInvoice,
  },
] as const;
