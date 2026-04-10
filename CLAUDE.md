# CLAUDE.md — Decalyze: Full Project Reference

> **What is this file?**
> This is the single source of truth for the Decalyze web application. It covers the product vision, design system, site architecture, page-by-page breakdowns, data models, article content structure, and everything a developer (or AI coding agent) needs to build, extend, or maintain this project. Keep it updated as the product evolves.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [Design System](#3-design-system)
4. [Site Architecture & Navigation](#4-site-architecture--navigation)
5. [Page-by-Page Breakdown](#5-page-by-page-breakdown)
   - 5.1 [Landing / Home Page (Marketing)](#51-landing--home-page-marketing)
   - 5.2 [Onboarding / Sign-Up Flow](#52-onboarding--sign-up-flow)
   - 5.3 [App Dashboard (Logged In)](#53-app-dashboard-logged-in)
   - 5.4 [Instructional Area Page](#54-instructional-area-page)
   - 5.5 [KPI Page](#55-kpi-page)
   - 5.6 [Article View Page](#56-article-view-page)
   - 5.7 [Saved Articles / Favorites](#57-saved-articles--favorites)
   - 5.8 [Profile Page](#58-profile-page)
   - 5.9 [Leaderboard Page](#59-leaderboard-page-deprioritized)
6. [Data Models](#6-data-models)
   - 6.1 [User](#61-user)
   - 6.2 [Career Cluster](#62-career-cluster)
   - 6.3 [Instructional Area](#63-instructional-area)
   - 6.4 [KPI](#64-kpi)
   - 6.5 [Article](#65-article)
   - 6.6 [UserArticleProgress](#66-userarticleprogress)
7. [Full KPI & Instructional Area Reference](#7-full-kpi--instructional-area-reference)
   - 7.1 [Finance](#71-finance)
   - 7.2 [Entrepreneurship](#72-entrepreneurship)
   - 7.3 [Business Management & Operations](#73-business-management--operations)
   - 7.4 [Marketing](#74-marketing)
   - 7.5 [Hospitality & Tourism](#75-hospitality--tourism)
   - 7.6 [Sports & Entertainment Marketing](#76-sports--entertainment-marketing)
   - 7.7 [Buying, Merchandising & Retail](#77-buying-merchandising--retail)
8. [Article Content Structure](#8-article-content-structure)
9. [Notifications & Countdown Logic](#9-notifications--countdown-logic)
10. [AI Integration](#10-ai-integration)
11. [Mascot & Branding Details](#11-mascot--branding-details)
12. [Pricing & Monetization](#12-pricing--monetization)
13. [To-Do / Build Order](#13-to-do--build-order)

---

## 1. Project Overview

**Name:** Decalyze (also explored: Decanalyze)
**Tagline:** Apply real-world business trends to your DECA roleplay — and win.
**Mission:** Help DECA students find, understand, and apply current business trends to their competitive event roleplays and presentations. Bridge the gap between classroom KPIs and real companies doing real things.
**Org type:** Nonprofit (can generate revenue to cover expenses; 90% IRS rule applies).
**Founders:** Built by DECA competitors — 2× ICDC qualifiers, top-10 finishers, top roleplay in one of the most competitive DECA states.
**Target users:** DECA members competing in Principles events and Series events across all career clusters.

**Core loop:**
```
Profile setup (career cluster) → Browse instructional areas → Pick a KPI
→ Read curated article with highlighted takeaways → Save to favorites
→ Apply in next roleplay → (optional) Practice roleplay feature
```

---

## 2. Tech Stack

> Fill in the actual stack as it is decided. The recommendations below match the project's current direction.

| Layer | Choice | Notes |
|---|---|---|
| Frontend framework | React (Next.js) | SSR for SEO on landing page |
| Styling | Tailwind CSS | Matches rounded, clean design system |
| Font | Comfortaa | Load from Google Fonts |
| Backend / BaaS | Convex | Real-time DB |
| Auth | Convex Auth or Clerk | Email + social login |
| AI | None (current phase) | No API keys needed now; all article summaries and KPI explanations written manually by team and pasted in. Subject to change in a future phase. |
| Article sourcing | Manually curated | Team writes summaries + highlights outside the app and pastes into the database. Link always points to original source. |
| Hosting | Vercel | Next.js native |
| Email / push notifications | Resend (email) + Expo push (if native app) | Competition countdown alerts |

---

## 3. Design System

### 3.1 Color Palette

```css
/* Primary blue — "Deca Blue" */
--color-deca-blue: #0072ce;          /* Main CTA buttons, active states, accents — official Deca Blue */
--color-deca-blue-light: #66b2e8;    /* Hover states, soft backgrounds */
--color-deca-blue-dark: #005099;     /* Text on light, navbar */

/* Neutrals */
--color-off-white: #F8F5F0;          /* Page background — cream/beige white */
--color-cream: #F1EDE6;              /* Card backgrounds, subtle sections */
--color-warm-gray: #C8BFB5;          /* Borders, dividers */

/* Text */
--color-text-primary: #1A1A2E;       /* Dark navy — headings, body */
--color-text-secondary: #5A6275;     /* Subtitles, helper text */
--color-text-muted: #9AA1AF;         /* Timestamps, metadata */

/* Highlights (for article KPI highlighting) */
--color-highlight-yellow: #FFF3A3;   /* Default KPI highlight */
--color-highlight-blue: #C2E0FF;     /* Alt highlight — second KPI on same article */
--color-highlight-green: #C6F0D0;    /* Alt highlight — third KPI */

/* Status / feedback */
--color-success: #4CAF7D;
--color-warning: #F5A623;
--color-error: #E05252;
```

### 3.2 Typography

```css
/* All text uses Comfortaa — import from Google Fonts */
@import url('https://fonts.googleapis.com/css2?family=Comfortaa:wght@300;400;600;700&display=swap');

font-family: 'Comfortaa', cursive;

/* Scale */
--text-xs:   12px;   /* labels, badges */
--text-sm:   14px;   /* helper text, metadata */
--text-base: 16px;   /* body copy */
--text-lg:   18px;   /* card titles, subheadings */
--text-xl:   22px;   /* section headers */
--text-2xl:  28px;   /* page titles */
--text-3xl:  36px;   /* hero headline */
--text-4xl:  48px;   /* landing page big headline */

font-weight-normal: 400;
font-weight-semibold: 600;
font-weight-bold: 700;
```

### 3.3 Spacing & Radius

```css
/* Border radius — everything is rounded */
--radius-sm:  8px;    /* small buttons, chips */
--radius-md:  12px;   /* cards, inputs */
--radius-lg:  20px;   /* modals, panels */
--radius-xl:  32px;   /* hero cards, large containers */
--radius-full: 9999px; /* pills, avatars */

/* Spacing scale (multiples of 4px) */
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-6: 24px;
--space-8: 32px;
--space-12: 48px;
--space-16: 64px;
```

### 3.4 Shadows

```css
--shadow-card: 0 2px 12px rgba(0, 114, 206, 0.08);
--shadow-hover: 0 6px 24px rgba(0, 114, 206, 0.18);
--shadow-modal: 0 16px 48px rgba(0, 0, 0, 0.12);
```

### 3.5 Component Patterns

- **Buttons:** Rounded-full pill shape. Primary = Deca Blue fill, white text. Secondary = white fill, Deca Blue border + text. Hover: slight scale-up (transform: scale(1.02)) + deeper shadow.
- **Cards:** Off-white or cream background, 12–20px border radius, soft card shadow. On hover, shadow deepens.
- **Inputs:** Off-white background, warm-gray border, 12px radius. Focus: Deca Blue border, no harsh outlines.
- **Navigation sidebar:** White background, Deca Blue for active item (left border accent + text color change). Icons alongside each label.
- **Badges / chips:** Pill-shaped, small font, Deca Blue light background with Deca Blue dark text.
- **Highlighted text in articles:** Inline `<mark>` elements styled with highlight colors above. No heavy boxes — just a gentle color wash behind the text.
- **Loading states:** Skeleton loaders (cream/warm-gray shimmer). No spinners.

---

## 4. Site Architecture & Navigation

### 4.1 Public Routes (unauthenticated)

```
/                    → Landing page (marketing)
/about               → About the team
/signup              → Onboarding step 1
/login               → Login page
```

### 4.2 App Routes (authenticated)

```
/dashboard           → Main app home (logged-in)
/area/:areaId        → Instructional area page (list of KPIs) — filtered to user's cluster
/kpi/:kpiId          → KPI detail page (list of articles)
/article/:articleId  → Full article view with highlights
/saved               → Saved / favorited articles
/profile             → User profile & settings
/leaderboard         → Leaderboard (engagement-based; deprioritized, build later)
```

> **No career cluster route exists.** The app determines the user's career cluster automatically from their event selection in their profile. All navigation is personalized from the start. The cluster name is displayed as a label at the top of the sidebar (e.g., "Browsing: Marketing Cluster") but users never navigate to a cluster page — they go directly to instructional areas.

### 4.3 Global Navigation (Logged In)

**Top bar:**
- Left: Decalyze logo (wordmark + mascot icon, small)
- Center: Search bar (search KPIs and articles)
- Right: Notification bell + avatar/profile icon

**Left sidebar (collapsible on mobile):**
```
📚 [Cluster Name]     ← Static label at top, e.g. "Marketing Cluster" — not a link
─────────────────────
🏠 Dashboard
📖 My Areas          (lists all instructional areas for user's cluster)
🔖 Saved Articles
👤 Profile
🏆 Leaderboard       (grayed out or hidden until built)
```

The cluster label at the top of the sidebar is read-only — it tells the user which cluster they're browsing. Clicking it does nothing. Changing the cluster requires going to Profile and updating their event selection.

---

## 5. Page-by-Page Breakdown

---

### 5.1 Landing / Home Page (Marketing)

**Route:** `/`

**Purpose:** Convince a DECA student to sign up. Communicates credibility (built by competitors), value prop, and how the app works.

#### Sections in order:

**Section 1 — Hero**
- Large headline: something like "Win your next DECA roleplay with real-world trends."
- Sub-headline: 1–2 sentences explaining the core loop.
- Two CTA buttons: "Get Started Free" (primary) and "See How It Works" (scrolls to walkthrough).
- Background: clean off-white/cream with a subtle blue geometric accent or mascot illustration.
- Mascot (Deca Dolphin 🐬) appears here as a small animated character or illustration.

**Section 2 — Why Decalyze (Value Props)**
- 3–4 horizontal cards (or icons with short text) explaining the core benefits:
  1. Find articles mapped to your exact KPI
  2. See the key takeaway highlighted — no fluff
  3. Save articles, organized automatically by instructional area
  4. Practice applying trends with mini-roleplay prompts
- Interactive element: clicking a "?" icon on each card could expand a short explanation (accordion or tooltip).

**Section 3 — How It Works (Walkthrough)**
- Step-by-step visual walkthrough, numbered 1–4:
  1. Pick your DECA event → app loads your career cluster & KPIs
  2. Browse instructional areas → click into a KPI
  3. Scroll articles → see the highlighted key sentence
  4. Save to favorites → organized for you automatically
- Use simple phone mockup illustrations or screenshot placeholders.
- This section should be visually interactive (e.g., clicking step 1 highlights it while the mockup next to it swaps to show that screen).

**Section 4 — About Us / Credibility**
- Either two separate cards or a combined "built by competitors" blurb.
- Credentials to mention: 2× ICDC qualifier, top-10 finishes, top roleplay in New York (one of the most competitive DECA states).
- Tone: confident but not braggy. "We built this because we needed it."
- Optional: small team photos or avatars later once available.

**Section 5 — Testimonials**
- Placeholder section for now. Show 2–3 empty card slots with "Testimonial coming soon" or leave commented out.
- Structure for later: quote text + name + event type + what place they got.

**Section 6 — Footer**
- Logo + one-line mission
- Links: About, Sign Up, Log In, Privacy Policy, Terms of Service
- Social: Instagram link (icon)
- "Made with 💙 for DECA students"

---

### 5.2 Onboarding / Sign-Up Flow

**Route:** `/signup`

**Purpose:** Collect enough info to personalize the app immediately. Keep it feeling warm and personal, not like a form.

**Step 1 — Basic account info**
- Email
- Password (or "continue with Google")
- First name (so the app can say "Hey [name]!")

**Step 2 — Personalization questions** (shown one at a time, big and friendly, like Typeform)

Questions in order:
1. "Which DECA event are you competing in?" → dropdown/search of all events, grouped by cluster
2. "What state are you in?" → dropdown (used for regional context in articles/leaderboard later)
3. "How many years have you been in DECA?" → 1 / 2 / 3 / 4+ (doesn't actually change content — just makes it feel personalized)
4. "How did you hear about us?" → Word of mouth / Instagram / DECA chapter / Google / Other (this is analytics for the team)
5. "When is your next competition?" → date picker (powers the countdown on dashboard)

**Step 3 — Mascot intro screen**
- Brief animated or illustrated screen: Deca Dolphin waves hello, says something like "Nice to meet you, [Name]! Let's get you ready to win."
- Single "Let's go →" CTA.

After onboarding: redirect to `/dashboard`.

---

### 5.3 App Dashboard (Logged In)

**Route:** `/dashboard`

**Purpose:** The "front page" of the app for logged-in users. Motivating, quick to navigate.

#### Sections:

**Top — Competition countdown**
- Large, friendly countdown widget: "Your next competition is in X days"
- As the date approaches, the widget changes color/size/urgency:
  - > 30 days: calm blue
  - 14–30 days: orange accent
  - < 14 days: red accent + pulsing
  - < 7 days: "You've got this 🐬" message from mascot

**Middle-left — Article of the Day**
- One curated article card, selected based on user's career cluster.
- Shows: Article title, which KPI it maps to, the highlighted sentence, source name, and a "Read Now" button.
- Changes daily (or weekly, ramp up to daily 1 month before comp).

**Middle-right — Deca Dolphin Weekly Wonder**
- A fun real-world trend factoid: "Did you know? [Company X] is currently doing [Thing Y] — here's how that applies to [KPI Z]."
- Sourced manually by the team.
- Has a "Share" button and a "Comment / tell us how it went" link (later feature).

**Bottom — Your Instructional Areas (quick access)**
- Row of cards, one per instructional area for the user's cluster.
- Each card shows: Area name, number of KPIs, number of unread articles (badge).
- Clicking goes to `/area/:areaId`.

---

### 5.4 Instructional Area Page

**Route:** `/area/:areaId`

**Purpose:** Shows all KPIs for a given instructional area. Entry point to actual content. The app already knows the user's cluster from their profile — this page is always filtered to their cluster's areas only.
- Breadcrumb: Cluster → Instructional Area
- Page title: area name (e.g., "Promotion")
- Short definition of the instructional area.
- List/grid of KPI cards — each card shows:
  - KPI statement (the full performance indicator text)
  - Number of articles tagged to it
  - Preview of the most recent article's headline
  - "Explore" button → goes to `/kpi/:kpiId`
- KPIs are ordered by how frequently they appear in DECA roleplays (most common first, based on historical analysis in section 7).

---

### 5.5 KPI Page

**Route:** `/kpi/:kpiId`

**Purpose:** Displays all articles mapped to a specific KPI. This is where students spend most of their time.

#### Layout:
- Breadcrumb: Cluster → Area → KPI
- Page title: the KPI statement in full.
- One-paragraph explanation of the KPI in plain language (what it means, why DECA tests it, how to address it in a roleplay).
- Article list — each article shows as a card with:
  - Article headline (placeholder: "Decalyze team will add in later" until real content is filled in)
  - Source name (placeholder: "—" until filled in)
  - 1–2 sentence summary (placeholder: blank/empty state until filled in)
  - The highlighted key sentence (placeholder: blank until filled in)
  - Tags: which KPIs this article covers (shown as small pills)
  - "Read Article" button → `/article/:articleId`
  - Bookmark icon (top right of card) to save to favorites
- If no articles have been added yet for a KPI, show an empty state: "Content coming soon — check back soon 🐬"
- Articles are sorted by recency by default, with a toggle for "Most Relevant."

---

### 5.6 Article View Page

**Route:** `/article/:articleId`

**Purpose:** Full article reading experience. Shows the summary + key highlighted takeaways. Links out to the original source.

#### Layout:

**Top section:**
- Article headline (large, bold)
- Source name + external link icon → opens original article in new tab
- Date published / date added to Decalyze
- Tags: KPIs this article is mapped to (clickable pills)
- "Save to Favorites" button (bookmarks icon, toggles)

**Body section:**
- The article is NOT reproduced in full (copyright). Instead:
  - A brief AI/manually-written intro (2–4 sentences) explaining the article's main idea and why it matters to the KPI.
  - A structured breakdown: 3–5 key sections, each with a short subheading and 2–4 sentences in the team's own words.
  - Highlighted sentences are shown in `<mark>` tags with the KPI label floating above them.
  - Each highlighted block says: "This connects to: [KPI name]"
  - If the user is viewing the article from within a specific KPI, only that KPI's highlights show (other KPI highlights are grayed out or hidden).
- At the bottom: "Read the full article →" external link to original source.

**Practice prompt (bottom of article):**
- A single-sentence roleplay scenario written manually by the Decalyze team and pasted into the database.
- Placeholder text when not yet filled in: *"Decalyze team will fill this in later."*
- If a prompt exists, users can read it and reflect — there is no submission or AI feedback in the current phase. This is a future feature.
- This section is clearly labeled as a reflection prompt, not a graded exercise.

**Related articles (bottom):**
- 2–3 other articles that share the same KPI tag.

---

### 5.7 Saved Articles / Favorites

**Route:** `/saved`

**Purpose:** The user's personal library of saved articles. Automatically organized by instructional area.

#### Layout:
- Page title: "Your Saved Articles"
- Grouped by instructional area (accordion or tabs):
  - Each group header: area name + count of saved articles
  - Collapsed by default; clicking expands.
  - Inside: same article cards as on the KPI page.
- Sort options: Recently saved / By instructional area / By KPI
- Search bar to filter saved articles by keyword.
- Empty state: mascot with "You haven't saved anything yet! Go explore →"

---

### 5.8 Profile Page

**Route:** `/profile`

**Purpose:** View and edit personal settings. See reading progress stats.

#### Sections:

**Account info:**
- Name — text input (free type)
- Email — text input (free type)
- Password — "Change Password" button opens a modal
- State — **dropdown** of all 50 US states + DC
- Years in DECA — **dropdown**: 1 / 2 / 3 / 4+

**DECA event info:**
- Current DECA event — **dropdown** (searchable), organized by cluster. Changing this updates the user's cluster, which updates everything else in the app.
- Competition date — **date picker**

> **Important:** Changing the event in the dropdown immediately re-derives the user's career cluster. The sidebar cluster label and all browsing tabs update to reflect the new cluster.

**Reading stats (light gamification):**
- Total articles read
- Instructional areas explored (out of total for cluster)
- KPIs with at least one article read (progress bar: X / total KPIs in cluster)
- Streak: "You've read articles X days in a row 🔥"

**How you heard about us:**
- **Dropdown** (read-only display — shown but not editable after initial signup): Word of mouth / Instagram / DECA chapter / Google / Other

**Notification preferences:**
- Toggle: Email notifications (daily/weekly article, competition reminders) — on/off switch
- Toggle: Push notifications (if app) — on/off switch

---

### 5.9 Leaderboard Page (Deprioritized)

**Route:** `/leaderboard`
**Status:** Design it now, build it later.

#### Concept: Engagement-Based Scoring

The leaderboard rewards activity on Decalyze itself — not self-reported competition placements. This keeps it objective, verifiable, and motivating even before competition season. Points are automatically tracked by the app based on in-app actions.

#### Point System

| Action | Points |
|---|---|
| Read an article (scrolled to bottom) | 5 pts |
| Save an article to favorites | 3 pts |
| Read articles across 3+ different instructional areas in one session | 10 pts bonus |
| Complete all articles for a single KPI | 15 pts |
| Read an article within 7 days of it being added | 8 pts (early reader bonus) |
| Log in 3 days in a row (streak) | 10 pts |
| Log in 7 days in a row (streak) | 25 pts |
| Complete all KPIs in one instructional area | 20 pts |
| Read 10 total articles | 20 pts milestone badge |
| Read 25 total articles | 50 pts milestone badge |
| Read 50 total articles | 100 pts milestone badge |

> Points are computed server-side from verified user actions. Users cannot self-report points.

#### Leaderboard Scopes

- **My Chapter** — leaderboard filtered by users in the same state/chapter (future: chapter verification)
- **National** — all users ranked

#### Display

- Top 10 shown with rank, name (or username), cluster, and point total
- User's own rank always shown even if outside top 10 (e.g., "You are ranked #47 nationally")
- Optional: badges displayed next to name for milestones (e.g., 🔥 for streaks, 📚 for reading milestones)
- Weekly reset option TBD (or cumulative all-time — decide later)

---

## 6. Data Models

All models are described in conceptual terms. Map to your actual database schema (Convex, Postgres, etc.) as needed.

---

### 6.1 User

```typescript
User {
  id: string                     // unique user ID
  firstName: string
  email: string
  state: string                  // US state abbreviation
  yearsInDeca: number            // 1–4+
  howHeardAboutUs: string        // "word_of_mouth" | "instagram" | "chapter" | "google" | "other"
  selectedEventId: string        // FK → Event (the specific DECA event)
  clusterId: string              // derived from selectedEventId → career cluster
  nextCompetitionDate: Date | null
  savedArticleIds: string[]      // array of Article IDs
  readArticleIds: string[]       // array of Article IDs (for streak/stats)
  createdAt: Date
  updatedAt: Date
  subscriptionTier: "free" | "premium"
  aiCallsToday: number           // for rate limiting
  aiCallsResetAt: Date
}
```

---

### 6.2 Career Cluster

```typescript
CareerCluster {
  id: string
  name: string                   // e.g., "Marketing"
  emoji: string                  // e.g., "📈"
  description: string            // 1–2 sentence description
  instructionalAreaIds: string[] // FK → InstructionalArea[]
  events: string[]               // list of DECA events in this cluster
}
```

---

### 6.3 Instructional Area

```typescript
InstructionalArea {
  id: string
  name: string                   // e.g., "Promotion"
  clusterId: string              // FK → CareerCluster
  description: string            // 1 sentence plain-language explanation
  kpiIds: string[]               // FK → KPI[]
}
```

---

### 6.4 KPI

```typescript
KPI {
  id: string
  statement: string              // Full KPI text, e.g., "Explain the role of promotion..."
  instructionalAreaId: string    // FK → InstructionalArea
  clusterId: string              // FK → CareerCluster (denormalized for easy lookup)
  plainExplanation: string       // 1-paragraph plain-language explanation for students
  historicalFrequency: number    // how many times seen in past DECA roleplays (for ordering)
  articleIds: string[]           // FK → Article[]
}
```

---

### 6.5 Article

```typescript
Article {
  id: string
  headline: string               // The article's title
  sourceName: string             // e.g., "Harvard Business Review"
  sourceUrl: string              // External link to original article
  datePublished: Date | null     // Original publication date
  dateAddedToDecalyze: Date

  // Content — written by the team or AI, not reproduced from source
  introSummary: string           // 2–4 sentence intro explaining main idea and KPI relevance
  sections: ArticleSection[]     // Structured breakdown (see below)

  kpiIds: string[]               // All KPIs this article maps to
  instructionalAreaIds: string[] // Derived from kpiIds
  clusterIds: string[]           // Derived from kpiIds

  highlights: ArticleHighlight[] // Key sentences and which KPI each maps to

  practicePrompt: string         // Written manually by Decalyze team and pasted in. Placeholder: "Decalyze team will fill this in later."

  isActive: boolean              // Set to false to hide without deleting
  createdAt: Date
  updatedAt: Date
}

ArticleSection {
  id: string
  subheading: string             // Short section title
  body: string                   // 2–4 sentences in team's own words
  kpiId: string | null           // If this section is especially relevant to one KPI
}

ArticleHighlight {
  id: string
  text: string                   // The highlighted sentence or phrase
  kpiId: string                  // Which KPI this highlight connects to
  note: string | null            // Optional tooltip: why this connects to the KPI
}
```

---

### 6.6 UserArticleProgress

```typescript
UserArticleProgress {
  id: string
  userId: string
  articleId: string
  savedAt: Date | null           // null if not saved
  readAt: Date | null            // null if not read; set when user scrolls to bottom of article
  pointsAwarded: number          // points logged for leaderboard from this interaction
}
```

---

## 7. Full KPI & Instructional Area Reference

> Each cluster lists its instructional areas. Under each area, 10 KPIs are listed (based on DECA's 2025–2026 exam blueprints and historical roleplay analysis). KPIs are ordered from most frequently tested to least.
>
> **For developers:** Each KPI here maps directly to a `KPI` record in the database. The `statement` field is the bullet text below.

---

### 7.1 Finance

**Instructional areas:** Business Law · Communications · Customer Relations · Economics · Emotional Intelligence · Financial Analysis · Financial-Information Management · Information Management · Marketing · Operations · Professional Development · Risk Management

#### Financial Analysis (most tested — nearly every BFS roleplay)

1. Explain the nature of financial analysis — the process of evaluating businesses, projects, budgets, and financial data to assess performance and suitability.
2. Interpret financial statements — reading income statements, balance sheets, and cash flow statements to evaluate a company's financial health.
3. Analyze a company's financial condition — comparing key ratios (liquidity, profitability, leverage) to benchmarks and competitors.
4. Explain the role of finance in business — how financial decision-making connects to overall business strategy and stakeholder value.
5. Describe sources of income for a business — revenue streams including sales, investments, licensing, and service income.
6. Explain the nature of budgets — how businesses plan income and expenses over a defined period to achieve financial goals.
7. Interpret cash flow statements — tracking money in and out of the business to assess liquidity and operational health.
8. Calculate financial ratios — applying formulas (current ratio, ROE, debt-to-equity, etc.) to quantify financial performance.
9. Distinguish between fixed and variable costs — understanding which costs change with output and which stay constant.
10. Explain the concept of return on investment (ROI) — measuring the gain or loss from an investment relative to its cost.

#### Operations (Finance cluster)

1. Explain the nature of operations — the management of a business's internal workings to extract value from tangible and intangible assets.
2. Explain the nature of overhead/operating costs — fixed and variable costs required to run a business, separate from direct production costs.
3. Explain the employee's role in expense control — how employees at every level minimize waste to protect the company's bottom line.
4. Maintain data security — protecting financial records and business information from unauthorized access.
5. Explain information privacy, security, and confidentiality considerations — data must be encrypted and access-controlled per compliance standards.
6. Discuss the role of ethics in operations — balancing profit goals with ethical obligations in business decisions and disclosures.
7. Organize and prioritize work — managing tasks and deadlines efficiently, especially where accuracy and timeliness affect business decisions.
8. Streamline work processes — identifying and eliminating inefficiencies to reduce operating costs.
9. Describe the use of technology in operations — how automated systems and AI tools reduce labor costs and improve accuracy.
10. Comply with policies and procedures for property and equipment — following company policies on resource use for proper cost accounting.

#### Economics (Finance cluster)

1. Explain the principles of supply and demand — quantity demanded vs. quantity supplied and how price reflects equilibrium.
2. Describe the functions of prices in markets — price as a signal balancing supplier offerings and buyer needs.
3. Describe the economic impact of inflation on business — how rising costs of inputs force businesses to raise prices or cut costs.
4. Identify factors affecting a business's profit — external factors (economy, competition, taxes) and internal factors (labor, overhead).
5. Explain the concept of competition — direct and indirect competitors and their effect on pricing and marketing strategy.
6. Determine factors affecting business risk — consumer preferences, economic conditions, location, and regulations.
7. Describe concepts of economics and economic activities — macro and microeconomic forces affecting business decisions.
8. Explain the economic impact of interest-rate fluctuations — higher rates raise borrowing costs and dampen consumer spending.
9. Determine the impact of business cycles on business activities — expansion vs. recession and how businesses adapt.
10. Explain the role of business in society — businesses as drivers of employment, community prosperity, and innovation.

---

### 7.2 Entrepreneurship

**Instructional areas:** Business Law · Channel Management · Communications · Customer Relations · Economics · Emotional Intelligence · Entrepreneurship · Financial Analysis · Human Resources Management · Information Management · Market Planning · Marketing · Marketing-Information Management · Operations · Pricing · Product/Service Management · Professional Development · Promotion · Quality Management · Risk Management · Selling · Strategic Management

#### Information Management (most tested in PEN roleplays)

1. Assess information needs — determining what data is required to solve a problem or make a business decision.
2. Obtain needed information efficiently — acquiring necessary information quickly from direct, reliable sources.
3. Conduct an environmental scan to obtain business information — gathering external data on competitors, economic conditions, and trends.
4. Evaluate quality and source of information — judging reliability by checking accuracy, objectivity, and credibility of sources.
5. Draw conclusions based on information analysis — synthesizing data to form justified business decisions by identifying patterns.
6. Discuss the nature of information management — collecting, organizing, storing, and using data to support business goals.
7. Monitor internal records for business information — reviewing company data to spot performance issues, trends, or opportunities.
8. Apply information to accomplish a task — using gathered and evaluated data to execute specific business steps.
9. Describe current business trends — explaining major shifts influencing how companies operate and compete.
10. Explain the role of ethics in information management — moral principles guiding how a business handles, stores, and shares data.

#### Entrepreneurship (instructional area)

1. Explain the need for entrepreneurial discovery — identifying opportunities in the market that are unmet or underserved.
2. Describe the characteristics of successful entrepreneurs — risk tolerance, creativity, resilience, vision, and adaptability.
3. Explain the concept of entrepreneurship — owning and managing a business to create value through innovation.
4. Explain the role of business in society — how entrepreneurial businesses drive innovation, employment, and economic growth.
5. Assess opportunities for a new business — evaluating market gaps, feasibility, and scalability before launching.
6. Develop a business plan — drafting a comprehensive plan covering operations, marketing, finance, and management.
7. Describe methods used to evaluate business opportunities — market research, SWOT analysis, competitive analysis, prototyping.
8. Explain the importance of innovation — how bringing new products, services, or processes to market creates competitive advantage.
9. Explain the concept of intrapreneurship — applying entrepreneurial thinking within an existing organization.
10. Evaluate the risk of starting a new business — assessing financial, market, and operational risks before launch.

---

### 7.3 Business Management & Operations

**Instructional areas:** Business Law · Communications · Customer Relations · Economics · Emotional Intelligence · Financial Analysis · Information Management · Knowledge Management · Marketing · Operations · Professional Development · Project Management · Quality Management · Risk Management · Strategic Management

#### Customer Relations (most tested — PBM roleplays)

1. Explain the nature of positive customer relations — the belief that customers deserve your best; it benefits the business, employees, and customers alike.
2. Handle customer/client complaints — listen carefully, empathize, apologize without blame, and resolve or escalate appropriately.
3. Interpret business policies to customers/clients — state the policy, explain how it applies, emphasize fairness, stay calm.
4. Demonstrate a customer service mindset — ongoing commitment to customer satisfaction before, during, and after every transaction.
5. Reinforce service orientation through communication — every interaction signals that your purpose is to help and anticipate needs.
6. Develop rapport with customers — use empathy and relationship marketing to build trust that drives loyalty and repeat business.
7. Build and maintain relationships with customers — retain customers through consistent service quality and loyalty programs.
8. Respond to customer inquiries — be considerate, attentive, and offer full assistance to satisfy the customer's needs.
9. Determine ways of reinforcing company image through employee performance — employees are the brand; every interaction shapes customer perception.
10. Identify a company's brand promise — the company's commitment to consistently deliver a specific value and experience.

#### Emotional Intelligence

1. Describe the nature of emotional intelligence — the ability to identify, understand, and manage your own emotions and recognize others'.
2. Explain the importance of EI in the workplace — higher EI leads to better teamwork, leadership, conflict resolution, and communication.
3. Demonstrate self-awareness — recognizing your own emotions, strengths, weaknesses, and how they affect others.
4. Practice self-management — controlling disruptive emotions and impulses; staying professional under pressure.
5. Demonstrate empathy — understanding and sharing the feelings of others to build stronger relationships.
6. Use social skills effectively — managing relationships, communicating clearly, and resolving conflict constructively.
7. Demonstrate motivation — channeling internal drive toward goals even when facing obstacles or setbacks.
8. Recognize others' emotions — reading verbal and nonverbal cues to understand what colleagues and customers are feeling.
9. Handle stress and pressure professionally — staying calm and solution-focused in high-stakes situations like competition or difficult customers.
10. Explain the impact of EI on customer relations — emotionally intelligent employees deliver better service and create stronger customer loyalty.

---

### 7.4 Marketing

**Instructional areas:** Business Law · Channel Management · Communications · Customer Relations · Economics · Emotional Intelligence · Financial Analysis · Information Management · Market Planning · Marketing · Marketing-Information Management · Operations · Pricing · Product/Service Management · Professional Development · Promotion · Selling

#### Promotion (most tested — MCS and historical roleplays)

1. Explain the role of promotion in a marketing function — communicating value to target audiences through advertising, PR, personal selling, and sales promotion to drive action.
2. Explain the types of promotions — advertising, personal selling, sales promotion, public relations, and digital/direct marketing.
3. Describe the promotional mix — the combination of promotional tools used together to reach marketing goals.
4. Explain the use of business ethics in promotion — honest, non-deceptive messaging that accurately represents product features and price.
5. Explain the concept of advertising — paid, non-personal communication through media to reach a mass audience.
6. Describe the nature of public relations — managing the company's image through earned media, events, and community engagement.
7. Describe the concept of digital marketing — using online platforms, social media, SEO, and email to reach and convert customers.
8. Explain integrated marketing communications (IMC) — coordinating all promotional channels to deliver a consistent brand message.
9. Explain the nature of sales promotion — short-term incentives (coupons, contests, samples) designed to stimulate immediate purchase.
10. Identify the elements of the promotional budget — determining how much to spend on each promotional tool and how to allocate resources effectively.

#### Communications (PMK roleplays)

1. Explain the nature of effective verbal communications — language, tone, etiquette, and audience awareness in interpersonal and public speaking.
2. Demonstrate active listening skills — maintaining eye contact, minimizing distractions, responding appropriately, asking clarifying questions.
3. Employ communication styles appropriate to target audience — tailoring channel, tone, and language to match the audience.
4. Choose appropriate channel for workplace communication — selecting formal vs. informal channels based on message and urgency.
5. Explain the nature of effective written communications — clear purpose, appropriate tone, active language, correct grammar, good organization.
6. Write professional emails — greeting, clear purpose, concise body, courteous closing and signature.
7. Interpret others' nonverbal cues — reading posture, gestures, facial expressions, and vocal tone.
8. Select and utilize appropriate formats for professional writing — matching memo, letter, proposal, or plan to communication purpose.
9. Adapt written correspondence to targeted audiences — adjusting vocabulary, tone, and detail level to the reader's expertise level.
10. Explain how digital communications expose business to risk — leaks, misinterpretation without tone, and liability from unprofessional content.

---

### 7.5 Hospitality & Tourism

**Instructional areas:** Business Law · Communications · Customer Relations · Economics · Emotional Intelligence · Financial Analysis · Human Resources Management · Information Management · Knowledge Management · Market Planning · Marketing · Operations · Pricing · Product/Service Management · Professional Development · Promotion · Quality Management · Risk Management · Selling · Strategic Management

#### Economics (most tested across PHT, HLM, QSR roleplays)

1. Explain the principles of supply and demand — how price reflects equilibrium between what suppliers offer and what buyers want.
2. Describe the functions of prices in markets — price signals balance; too high reduces demand, too low creates shortages.
3. Describe the economic impact of inflation on business — rising food, labor, and supply costs force hospitality businesses to raise prices.
4. Identify factors affecting a business's profit — external (economy, competition, taxes) and internal (labor, operating costs) factors.
5. Explain the concept of competition — direct (other hotels/restaurants) and indirect (entertainment alternatives) competitors.
6. Determine factors affecting business risk — consumer preferences, economic conditions, location, and regulations.
7. Describe the concepts of economics and economic activities — macro/micro forces helping managers make smarter pricing decisions.
8. Explain the economic impact of interest-rate fluctuations — higher rates raise expansion costs and dampen travel spending.
9. Determine the impact of business cycles on business activities — expansions fill rooms; recessions force layoffs and adapted operations.
10. Explain the role of business in society — hospitality drives tourism revenue, employment, and community prosperity.

---

### 7.6 Sports & Entertainment Marketing

**Instructional areas:** Channel Management · Communications · Customer Relations · Economics · Emotional Intelligence · Financial Analysis · Information Management · Market Planning · Marketing · Marketing-Information Management · Operations · Pricing · Product/Service Management · Professional Development · Promotion · Selling · Strategic Management

> Note: Sports & Entertainment Marketing uses the Marketing cluster exam blueprint, with heavy emphasis on Promotion, Product/Service Management, and Marketing-Information Management.

#### Promotion

*(Same 10 KPIs as Marketing cluster Promotion above — reuse those records, tag with both cluster IDs)*

#### Product/Service Management

1. Explain the nature and scope of the product/service management function — planning, developing, maintaining, and improving products/services across their lifecycle.
2. Describe the concept of product mix — the complete set of products/services a company offers across all its lines.
3. Explain the nature of product/service branding — using names, logos, and design to create a distinct identity and build customer loyalty.
4. Identify the impact of product life cycles on marketing decisions — adjusting strategies across introduction, growth, maturity, and decline stages.
5. Describe the use of technology in product/service management — using data, automation, and platforms to enhance development and delivery.
6. Identify product-mix strategies — line extensions, brand extensions, product differentiation, and elimination decisions.
7. Explain the nature of product packaging — using design and materials to protect, communicate, and differentiate products.
8. Describe the impact of customer feedback on product/service development — using reviews, surveys, and data to iterate and improve.
9. Explain the role of customer experience in product/service management — designing every touchpoint to reinforce brand promise and drive loyalty.
10. Discuss the nature of corporate branding — how the overall company brand influences how individual products are perceived.

---

### 7.7 Buying, Merchandising & Retail

**Instructional areas:** Channel Management · Communications · Customer Relations · Economics · Emotional Intelligence · Financial Analysis · Information Management · Market Planning · Marketing · Marketing-Information Management · Operations · Pricing · Product/Service Management · Professional Development · Promotion · Selling · Strategic Management

> Note: Buying & Merchandising uses the Marketing cluster exam blueprint.

#### Pricing

1. Explain the nature and scope of the pricing function — the process of setting a price that reflects value, covers costs, and meets business goals.
2. Describe business ethics in pricing — transparent, fair pricing that avoids deception, price fixing, and predatory tactics.
3. Explain factors affecting pricing decisions — costs, competition, demand, consumer perception, and legal requirements.
4. Explain the concept of price elasticity — how sensitive demand is to price changes and why it matters for setting retail prices.
5. Describe pricing strategies — cost-plus, competitive, penetration, skimming, value-based, and psychological pricing.
6. Explain the role of supply and demand in pricing — how market forces naturally move prices toward equilibrium.
7. Identify customers' motives for buying — emotional vs. rational buying motives and how they affect willingness to pay.
8. Discuss the nature of profit — the difference between revenue and costs; why sustainable profit is essential to business survival.
9. Explain the concept of break-even analysis — the point at which revenue equals total costs and above which profit begins.
10. Explain legal considerations in pricing — price fixing, predatory pricing, and regulations around deceptive pricing practices.

---

## 8. Article Content Structure

> Articles in Decalyze are NOT full reproductions of third-party content (copyright). They are curated summaries and analyses written by the Decalyze team, with an external link to the source.

### How to Add an Article (Step-by-Step for Content Team)

1. Find a real news article, report, or business story relevant to a KPI.
2. Verify the source is credible (major publication, company blog, peer-reviewed).
3. In the Decalyze CMS/database, create a new Article record:

```
headline:        [paste the original headline OR write a clearer one]
sourceName:      [publication name]
sourceUrl:       [exact URL to original article]
datePublished:   [date from the article]
kpiIds:          [array of KPI IDs this article maps to]

introSummary:    [WRITE THIS — 2–4 sentences in your own words explaining:
                  1. What the article is about
                  2. What business trend or behavior it illustrates
                  3. Why it's directly relevant to the KPI]

sections:        [WRITE 3–5 sections, each with:]
  subheading:    [short title for the section]
  body:          [2–4 sentences in your OWN words — no copying from source]
  kpiId:         [optional: tag which KPI this section maps to most tightly]

highlights:      [2–4 key highlights, each with:]
  text:          [1–2 sentences in your own words capturing the most applicable idea]
  kpiId:         [which KPI this connects to]
  note:          [optional: "This shows how [Company X] applied [KPI concept Y]"]

practicePrompt:  "Decalyze team will fill this in later."
                 [When ready, fill in: one sentence, second person ("You are..."),
                  a roleplay scenario that asks the student to apply the article's core idea.
                  Format: "You are [role] at [type of business]. [Problem/situation].
                  How would you apply what you just learned to address it?"]
```

### Example Article Record (Blank Template)

```json
{
  "headline": "",
  "sourceName": "",
  "sourceUrl": "",
  "datePublished": null,
  "kpiIds": [],
  "introSummary": "",
  "sections": [
    { "subheading": "", "body": "", "kpiId": null },
    { "subheading": "", "body": "", "kpiId": null },
    { "subheading": "", "body": "", "kpiId": null }
  ],
  "highlights": [
    { "text": "", "kpiId": "", "note": "" },
    { "text": "", "kpiId": "", "note": "" }
  ],
  "practicePrompt": "Decalyze team will fill this in later."
}
```

### Fair Use Doctrine — What It Means for Decalyze

The Fair Use Doctrine (17 U.S.C. § 107) allows limited use of copyrighted material without permission under certain conditions. Courts weigh four factors together — no single factor is decisive. Here is how each factor applies to Decalyze, and what it requires of the content team:

**Factor 1 — Purpose and character of the use**
Courts favor nonprofit, educational, and transformative uses. Decalyze is a nonprofit educational platform, which works strongly in its favor. However, "educational" alone is not a free pass. The use must also be transformative — meaning the content must add new meaning, purpose, or expression beyond what the original source provides. Decalyze's model is transformative: we take a business news article and specifically connect its ideas to DECA KPIs in a way the original article never did. That recontextualization — written in our own words, for a specific student audience, for a specific learning purpose — is a genuine transformation.

**Factor 2 — Nature of the copyrighted work**
Courts are more lenient with factual, informational works (news articles, business reports, case studies) than with creative works (novels, songs, poetry). Business news is among the most favorable category for fair use. We should not, however, attempt to summarize highly creative content (ad campaigns, marketing copy, fiction) as if the same rules apply.

**Factor 3 — Amount and substantiality of the portion used**
This is where Decalyze's approach must be strictly enforced: **we never reproduce the original text.** Everything in the app — every introSummary, every section body, every highlight — must be written entirely in our own words. Even if it describes facts from the article, it must be a genuine rewrite, not a paraphrase that still mirrors the original phrasing or structure. The original article's words must never appear in the app. The external link (`sourceUrl`) is how users access the full original — that is its purpose.

**Factor 4 — Effect on the market for the original work**
Our model strongly supports this factor. We never reproduce the article in full. We always link directly to the original source. Decalyze does not substitute for reading the original — it supplements it. A student who reads our summary is more likely to click through to the original article, not less. Our use does not deprive publishers of revenue; if anything, it drives traffic to them.

### What This Means in Practice — Content Team Rules

These rules are **non-negotiable** and must be followed every time an article is added:

1. **Never copy any sentence from the original source.** Not even one. Not even if you change a word or two. Every sentence in the app must be written from scratch in your own words.
2. **Never mirror the structure of the original article.** Do not follow the article section-by-section. Read it, understand it, then write your own summary with your own structure.
3. **Always link to the original source** via `sourceUrl`. This is required on every article. It demonstrates good faith and supports the original publisher.
4. **Only use factual, published news and business content** — not creative works, ad copy, song lyrics, poems, or fictional content. Stick to business journalism, company blog posts, industry reports, and academic/research publications.
5. **Write for transformation, not reproduction.** Every sentence you write should answer: "How does this connect to the KPI the student is studying?" That specific educational connection is what makes the content transformative.
6. **When in doubt, don't.** If you're unsure whether something is too close to the original, rewrite it further or choose a different source. The safest path is always more rewriting, not less.
7. **Seek permission when possible.** For sources we use frequently (e.g., a specific business blog or publication), consider reaching out to ask for permission. This eliminates any risk entirely and can lead to partnerships.

> ⚠️ Note: Fair use is a legal doctrine evaluated case-by-case. Nothing in this document is legal advice. If Decalyze grows significantly and copyright questions arise, consult an attorney familiar with educational fair use.

---

### Content Rules for Article Writers

- **Never reproduce more than a few words from the original source.** Summaries must be fully rewritten in Decalyze's voice.
- **Always link to the original.** `sourceUrl` is required on every article.
- **One article can map to multiple KPIs.** Tag it accordingly. The highlight that shows will depend on which KPI page the user is browsing from.
- **Write practicePrompts in second person** ("You are...") to make it feel like a real roleplay.
- **Aim for 8th–10th grade reading level.** Clear, direct, no jargon. Students are 14–18.
- **Article of the Day candidates** should be flagged `isArticleOfDayCandidate: true` (add this field if needed).

---

## 9. Notifications & Countdown Logic

### Competition Countdown Rules

The countdown lives on the dashboard and adjusts behavior based on time until `user.nextCompetitionDate`:

| Time Until Competition | Behavior |
|---|---|
| More than 30 days | Calm display, standard blue. One weekly article recommendation. Weekly notification email. |
| 14–30 days | Orange accent color on countdown widget. Notifications increase to every-other-day. "Getting close!" message from mascot. |
| 7–14 days | Red accent + pulsing animation. Daily article pushed. Daily notification. |
| Less than 7 days | Red, urgent, pulsing. Mascot motivational message. "You've got this 🐬" |
| Day of / day after | "Good luck today!" message. After event, app asks: "How did it go? Did you advance?" |

### Post-Competition Flow

After the competition date passes, the app sends a follow-up prompt:
1. "Did you advance to the next level?" → Yes / No
2. If Yes: "Congrats! When is your next competition?" → updates `nextCompetitionDate`
3. "Keep up the streak — your next article is ready 🐬" → links back to dashboard

---

## 10. AI Integration

**Current status: No AI integration in the app. No API keys required.**

All content — article summaries, KPI explanations, highlights, and practice prompts — is written by the Decalyze team outside the website (in a separate document, using any tools they choose) and then pasted directly into the database. The website itself makes no AI API calls in this phase.

| Feature | How it works now |
|---|---|
| Article intro summary | Written by team, pasted into `introSummary` field |
| Article sections | Written by team, pasted into `sections[]` |
| Highlights | Written by team, pasted into `highlights[]` |
| KPI plain explanation | Written by team, pasted into `plainExplanation` field on KPI record |
| Practice prompt | Placeholder: "Decalyze team will fill this in later." — team fills in manually |
| Article of the Day | Rule-based selection (cluster match + recency date) — no AI |
| Deca Dolphin Weekly Wonder | Written by team manually each week |

### Future AI Features (not built yet — subject to change)

These are ideas for future phases. Nothing here should be built now.

- Practice prompt response feedback: student types a response, AI evaluates it against the KPI and article.
- Auto-tagging articles to KPIs using AI during content entry.
- AI-generated article summaries drafted for the team to review and edit before publishing.

When AI is added in a future phase, the team will revisit rate limiting, API key management, and whether a paid tier becomes necessary to cover costs.

---

## 11. Mascot & Branding Details

**Chosen mascot:** 🐬 Deca Dolphin (winner of the internal vote)

**Mascot name:** TBD (options: "Deco," "Finn," "Wave")

**Personality:** Smart, friendly, encouraging. Acts like a knowledgeable peer, not a teacher. Uses light humor. Always in the student's corner.

**Where the mascot appears:**
- Onboarding welcome screen (animated wave)
- Dashboard "Weekly Wonder" feature (Deca Dolphin Weekly Wonder)
- Competition countdown (changes expression based on urgency)
- Empty states ("Nothing saved yet! Go explore 🐬")
- Error pages ("Oops, something went wrong! Even dolphins make mistakes.")
- Post-competition follow-up ("How'd it go? Tell me everything!")

**Visual style:** Simple, flat illustration. Sunglasses on. Blue tones. Rounded, friendly lines — matches the overall design system.

---

## 12. Pricing & Monetization

**Current status: Entirely free. No paid tiers. No payment integration.**

All features of Decalyze are available to all users at no cost in the current phase. There is no premium tier, no paywall, and no payment processor integrated.

**Org type:** Nonprofit. The goal is to cover costs, not generate profit. Per IRS nonprofit rules, any revenue generated must go toward covering expenses, with surplus directed toward educational purposes.

### Current costs to cover (no revenue yet):
- Convex hosting
- Vercel hosting
- Domain name
- Email service (Resend or similar)

### Future monetization (not built — decide later):
If costs grow as the user base scales, the team may consider:
- A voluntary donation option ("Support Decalyze")
- An optional premium tier with advanced features (e.g., AI feedback, flashcard mode)
- Chapter/group licenses for DECA advisors

Any future pricing decisions should be benchmarked against comparable edtech apps (Quizlet, Fiveable, Khan Academy) and must comply with nonprofit revenue rules.

---

## 13. To-Do / Build Order

> Ordered by priority. Build MVP first, layer features second.

### Phase 1 — MVP (Target: April 20)

- [ ] Landing page (sections 1–4 minimum; testimonials placeholder)
- [ ] Sign-up / onboarding flow (all 5 steps)
- [ ] Auth (email + password minimum)
- [ ] Database schema set up (User, Cluster, Area, KPI, Article)
- [ ] Seed database with all KPIs for Principles events first (PBM, PEN, PFN, PHT, PMK)
- [ ] Cluster-aware sidebar (label at top, instructional areas filtered to user's event/cluster)
- [ ] Instructional area page (KPI list)
- [ ] KPI page (article list — all articles show placeholder title "Decalyze team will add in later")
- [ ] Article view page (template ready, all content fields blank/placeholder)
- [ ] Saved articles page (functional bookmarking)
- [ ] Dashboard (countdown + article of the day placeholder + area quick links)
- [ ] Profile page (all dropdowns: state, event, years in DECA; date picker for competition date)
- [ ] Responsive design (mobile-first)

### Phase 2 — Content

- [ ] First batch of real articles written by team and pasted in (target: 3–5 per top KPI)
- [ ] Practice prompts filled in for each article
- [ ] Article of the Day logic (daily rotation by cluster, notification email)
- [ ] Deca Dolphin Weekly Wonder (manual content, weekly cadence)
- [ ] Series events added to database (not just Principles)
- [ ] Instagram account launched + first posts

### Phase 3 — Growth Features

- [ ] Leaderboard (engagement-based point system, chapter scope first)
- [ ] Streak tracking (backend + display on profile)
- [ ] Competition result follow-up flow (post-event prompt from app)
- [ ] Beta roleplay practice feature (text-based reflection, no AI yet)
- [ ] Flashcard mode from article highlights
- [ ] Testimonials section (once real users have results to share)

### Phase 4 — AI & Monetization (future, subject to change)

- [ ] Evaluate whether AI integration is needed and affordable
- [ ] If yes: add Claude API, implement practice prompt feedback feature
- [ ] If costs require it: implement voluntary donation or optional paid tier
- [ ] Push notifications (if native app via Expo)
- [ ] Leaderboard expanded to state level

---

*Last updated: April 10, 2026*
*Maintained by: Decalyze team*
