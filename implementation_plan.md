# ProkerHub — Frontend Prototype Implementation Plan

## Overview

ProkerHub adalah platform web untuk manajemen rekrutmen program kerja (proker) organisasi mahasiswa. Prototype frontend ini dibangun dengan **Next.js 14 (App Router)**, **Tailwind CSS**, dengan desain **minimalist monochrome** terinspirasi dari Linear, Vercel, dan Notion.

Scope prototype: **UI-only** — semua data menggunakan mock/static JSON, tidak ada integrasi Supabase/API nyata di fase ini. Tujuan utama adalah memvalidasi UX flow, layout, dan design system sebelum integrasi backend.

---

## Tech Stack

| Layer | Choice | Alasan |
|---|---|---|
| Framework | Next.js 14 (App Router) | File-based routing, RSC, layout nesting |
| Styling | Tailwind CSS v3 | Utility-first, konsisten dengan design system |
| UI Components | shadcn/ui | Headless, mudah dikustomisasi ke monochrome theme |
| Icons | Lucide React | Minimal, clean line icons |
| Fonts | Geist (Vercel) | Professional, SaaS-feel |
| Animation | Framer Motion | Micro-interactions & page transitions |
| Charts | Recharts | Admin analytics, contribution stats |
| QR Code | qrcode.react | Certificate verification |
| Mock Data | Local JSON files | No backend dependency di prototype |

---

## Design System

### Color Tokens

```
Background: #FFFFFF (white)
Surface:    #F9F9F9 / #F4F4F5 (light gray)
Border:     #E4E4E7 (zinc-200)
Muted text: #71717A (zinc-500)
Body text:  #18181B (zinc-900)
Primary:    #09090B (black)
Accent:     #3F3F46 (zinc-700)
Badge colors: semantic (green/yellow/red) — subtle, low-saturation
```

### Typography Scale
- **Display** → `text-5xl/6xl font-bold tracking-tight`
- **Heading 1** → `text-3xl font-semibold`
- **Heading 2** → `text-xl font-semibold`
- **Body** → `text-sm/base text-zinc-700`
- **Caption/Label** → `text-xs text-zinc-500 uppercase tracking-wide`
- Font: **Geist** via `next/font/google`

### Radius & Spacing
- Card radius: `rounded-xl` (12px) / `rounded-2xl` (16px) for hero cards
- Borders: `border border-zinc-200` — no heavy shadows
- Spacing unit: 4px base → `gap-4`, `p-6`, `space-y-8`

### Component Primitives (shadcn/ui base, customized)
- `Badge` — Pending / Accepted / Rejected statuses
- `Button` — Black primary, ghost, outline variants
- `Card` — Subtle border, no shadow
- `Table` — Clean, minimal header
- `Dialog` / `Drawer` — Applicant detail, coordinator modal
- `Tabs` — Page-level navigation
- `Progress` — Quota indicators
- `Stepper` — Multi-step form

---

## Project Structure

```
d:\event-management\         (workspace root)
├── src/
│   ├── app/
│   │   ├── layout.tsx                    # Root layout + font + nav
│   │   ├── page.tsx                      # [1] Landing Page
│   │   ├── programs/
│   │   │   └── [slug]/
│   │   │       └── page.tsx              # [2] Program Detail
│   │   ├── register/
│   │   │   └── [slug]/
│   │   │       └── page.tsx              # [3] Registration (multi-step)
│   │   ├── status/
│   │   │   └── page.tsx                  # [4] Status Tracking
│   │   ├── history/
│   │   │   └── page.tsx                  # [5] History & Certificates
│   │   ├── contribution/
│   │   │   └── page.tsx                  # [6] Contribution Page
│   │   └── admin/
│   │       ├── layout.tsx                # Admin sidebar layout
│   │       ├── page.tsx                  # [7] Admin Dashboard
│   │       ├── programs/
│   │       │   └── page.tsx              # [8] Manage Programs
│   │       ├── divisions/
│   │       │   └── page.tsx              # [9] Manage Divisions
│   │       ├── applicants/
│   │       │   └── page.tsx              # [10] Applicant Review
│   │       └── certificates/
│   │           └── page.tsx              # [11] Certificate Management
│   ├── components/
│   │   ├── ui/                           # shadcn/ui base components
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── AdminSidebar.tsx
│   │   ├── landing/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── StatisticsSection.tsx
│   │   │   ├── ActiveProgramsSection.tsx
│   │   │   ├── ContributionSection.tsx
│   │   │   ├── FAQSection.tsx
│   │   │   └── ProgramCard.tsx
│   │   ├── program/
│   │   │   ├── ProgramBanner.tsx
│   │   │   ├── ProgramOverview.tsx
│   │   │   ├── TimelineSection.tsx
│   │   │   ├── OrgStructure.tsx
│   │   │   ├── DivisionCard.tsx
│   │   │   ├── DocumentationGallery.tsx
│   │   │   └── ProgramFAQ.tsx
│   │   ├── registration/
│   │   │   ├── StepIndicator.tsx
│   │   │   ├── PersonalInfoStep.tsx
│   │   │   ├── DivisionQuestionsStep.tsx
│   │   │   ├── ReviewStep.tsx
│   │   │   └── SuccessPage.tsx
│   │   ├── status/
│   │   │   ├── SearchForm.tsx
│   │   │   └── StatusResult.tsx
│   │   ├── history/
│   │   │   ├── ProfileSummary.tsx
│   │   │   ├── ProgramTimeline.tsx
│   │   │   ├── CertificateCard.tsx
│   │   │   └── AchievementBadge.tsx
│   │   ├── contribution/
│   │   │   ├── HallOfFame.tsx
│   │   │   ├── LeaderboardCard.tsx
│   │   │   └── ContribStats.tsx
│   │   └── admin/
│   │       ├── StatCard.tsx
│   │       ├── ActivityFeed.tsx
│   │       ├── ProgramTable.tsx
│   │       ├── DivisionManagement.tsx
│   │       ├── ApplicantTable.tsx
│   │       ├── ApplicantDrawer.tsx
│   │       ├── CoordinatorModal.tsx
│   │       └── CertificateManager.tsx
│   ├── lib/
│   │   ├── mock-data.ts                  # All static mock data
│   │   └── utils.ts                      # cn(), formatDate(), etc.
│   └── types/
│       └── index.ts                      # TypeScript interfaces
├── public/
│   └── images/                           # Placeholder images
├── tailwind.config.ts
├── next.config.ts
└── package.json
```

---

## Page-by-Page Breakdown

### [1] Landing Page `/`

**Sections & Components:**

| Section | Component | Notes |
|---|---|---|
| Hero | `HeroSection` | Large headline, CTA button, subtle grid bg |
| Statistics | `StatisticsSection` | 4 stat cards — animated counter on scroll |
| Active Programs | `ActiveProgramsSection` + `ProgramCard` | Responsive grid 1→2→3 col |
| Contribution | `ContributionSection` | Popular programs, fav divisions, active members |
| FAQ | `FAQSection` | Accordion style |
| Footer | `Footer` | Simple, minimal |

**Design Notes:**
- Hero: Full-width, serif/mono mixed headline, prominent CTA
- Stats: Large numerals, thin label underneath, slight border separator
- Program Cards: Image thumbnail, tag for status (Open/Closed), participant count

---

### [2] Program Detail Page `/programs/[slug]`

**Sections:**

| Section | Component |
|---|---|
| Banner | `ProgramBanner` — full-width image + overlay title |
| Overview | `ProgramOverview` — description, benefits list, requirements |
| Timeline | `TimelineSection` — vertical stepper with dates |
| Org Structure | `OrgStructure` — card grid: Chairman, Vice, Secretary, Treasurer |
| Division Recruitment | `DivisionCard` grid — quota bar, apply button |
| Gallery | `DocumentationGallery` — masonry/grid layout |
| FAQ | `ProgramFAQ` — accordion |

---

### [3] Registration Page `/register/[slug]`

**Multi-step flow:**

```
Step 1 → Personal Info → Step 2 → Division Questions → Step 3 → Review → Success
```

| Component | Responsibility |
|---|---|
| `StepIndicator` | Top progress bar with step labels |
| `PersonalInfoStep` | Name, NIM, WhatsApp — with validation |
| `DivisionQuestionsStep` | Dynamic form fields from mock division config |
| `ReviewStep` | Read-only summary of all inputs |
| `SuccessPage` | Registration code, pending status badge, next steps |

**UX Notes:**
- Each step validates before advancing
- State persists in `useState` (no backend in prototype)
- Success page shows unique 8-char mock code

---

### [4] Status Tracking Page `/status`

| Component | Detail |
|---|---|
| `SearchForm` | Radio toggle: Code / Name / WhatsApp |
| `StatusResult` | Program name, division, status badge |

**Status Badges:**
- `Pending` → `bg-yellow-50 text-yellow-700 border-yellow-200`
- `Accepted` → `bg-green-50 text-green-700 border-green-200`
| `Rejected` → `bg-red-50 text-red-700 border-red-200`

If **Accepted**: show "Gabung Grup WhatsApp" CTA button.

---

### [5] History & Certificates Page `/history`

| Component | Detail |
|---|---|
| `ProfileSummary` | Avatar initial, name, stats summary |
| Stats Row | Programs Joined, Certificates, Badges |
| `ProgramTimeline` | Vertical list of past programs with status |
| `CertificateCard` | Thumbnail + Download + Verify actions |
| `AchievementBadge` | Icon + label: Beginner/Active/Senior/Coordinator/Chairman |

---

### [6] Contribution Page `/contribution`

| Component | Detail |
|---|---|
| `HallOfFame` | Top 3 members — featured large cards |
| `LeaderboardCard` | Most Active Members list |
| `LeaderboardCard` | Most Popular Programs list |
| `LeaderboardCard` | Favorite Divisions list |
| `ContribStats` | Aggregate stats |
| Achievement Showcase | All badge types + unlock criteria |

---

### [7] Admin Dashboard `/admin`

Admin uses **persistent sidebar layout** (`AdminSidebar.tsx`).

| Component | Detail |
|---|---|
| `StatCard` | 5 KPI cards: Programs, Active, Applicants, Participants, Certs |
| Analytics Chart | Recharts bar/line — applicant trend over time |
| `ActivityFeed` | Right panel — recent actions (accepted X, created Y) |

---

### [8] Manage Programs `/admin/programs`

| Component | Detail |
|---|---|
| `ProgramTable` | Sortable table: name, status, divisions, applicants |
| Create/Edit Modal | Form: title, description, benefits, banner upload, group link |
| Timeline Editor | Inline date picker for 4 milestones |
| Core Team Editor | Chairman + optional fields |
| Delete Confirm | Dialog |

---

### [9] Manage Divisions `/admin/divisions`

- Program selector dropdown at top
- `DivisionManagement` card grid per division
- Create/Edit form per division: name, responsibilities, quota, custom questions
- Dynamic questions builder: add/remove/reorder question fields

---

### [10] Applicant Review `/admin/applicants`

| Component | Detail |
|---|---|
| `ApplicantTable` | Columns: Name, NIM, Division, Applied At, Status, Actions |
| Filter Bar | Program selector + Division selector + Status filter |
| `ApplicantDrawer` | Right slide-in drawer with full applicant detail & Q&A answers |
| Accept/Reject Actions | Inline row buttons + confirmation |
| `CoordinatorModal` | Assign coordinator role to accepted applicant |

---

### [11] Certificate Management `/admin/certificates`

| Component | Detail |
|---|---|
| Template Upload | Upload PNG/PDF template |
| Generate Single | Select participant → preview → generate |
| Bulk Generate | Select program/division → generate all accepted |
| Certificate List | Table with download, verify link, QR code |
| QR Verification | `qrcode.react` — embeds verification URL |

---

## Implementation Phases

### Phase 1 — Foundation (Day 1)
- [ ] Init Next.js 14 project in `d:\event-management`
- [ ] Install & configure Tailwind CSS, shadcn/ui, Framer Motion, Lucide
- [ ] Setup Geist font, global CSS tokens
- [ ] Create mock data file (`lib/mock-data.ts`)
- [ ] Build `Navbar` and `Footer` layout components
- [ ] Build `AdminSidebar` layout

### Phase 2 — Public Pages (Day 2-3)
- [ ] Landing Page (all 5 sections)
- [ ] Program Detail Page
- [ ] Registration Page (multi-step form)
- [ ] Status Tracking Page

### Phase 3 — Profile & Contribution (Day 3-4)
- [ ] History & Certificates Page
- [ ] Contribution / Hall of Fame Page

### Phase 4 — Admin Dashboard (Day 4-5)
- [ ] Admin Dashboard overview
- [ ] Manage Programs + Divisions
- [ ] Applicant Review + Drawer + Modal
- [ ] Certificate Management

### Phase 5 — Polish (Day 5-6)
- [ ] Framer Motion page transitions
- [ ] Scroll-triggered animations (stats counter, section reveals)
- [ ] Responsive audit (mobile, tablet, desktop)
- [ ] Empty states, loading skeletons
- [ ] Accessibility pass (focus rings, aria labels)

---

## Open Questions

> [!IMPORTANT]
> **Q1 — Project Location**: Should the app be initialized inside `d:\event-management` (current workspace) or the `d:\proker-hub` directory currently open in the editor? Your editor shows `d:\proker-hub` as active. Clarify which directory to use.

> [!IMPORTANT]
> **Q2 — Language**: Apakah semua UI text dalam Bahasa Indonesia atau campuran English? Hero headline sudah dalam BI, apakah label seperti "Programs", "Dashboard", "Applicants" juga perlu dalam BI?

> [!NOTE]
> **Q3 — Authentication Mock**: Untuk admin pages, apakah perlu mock login page dengan simple credential (`admin/admin`) atau admin route langsung accessible tanpa auth di prototype?

> [!NOTE]
> **Q4 — Depth vs Breadth**: Apakah lebih prioritas semua 11 halaman selesai dengan UI minimal, atau fokus ke 5-6 halaman utama dengan polish tinggi?

---

## Verification Plan

### Manual UI Review
- Buka setiap halaman di browser, cek layout, typography, spacing
- Test multi-step form flow dari Step 1 → Success
- Test status search dengan mock data
- Test admin table filter & drawer
- Resize ke 375px (mobile) dan 768px (tablet)

### Build Check
```bash
npm run build  # No TypeScript / build errors
```
