# PayFocus Website Redesign — Master Plan & UI Architecture

## 1. Project Context & Objective
Build a working, production-grade **React + Vite + Tailwind CSS** website skeleton for **PayFocus** (`payfocus.in`). 
The goal is to consolidate scattered legacy features into a clean, authoritative B2B Fintech enterprise architecture centered on two core products:
1. **Payment Orchestration** (Unified collection & reconciliation folded inside this product)
2. **Payouts Platform** (24x7 instant & bulk disbursements)

**Current Phase:** Functional React Skeleton with complete routing, dual-navigation state management, interactive diagrams/mockups, and realistic fintech placeholder copy (final copy will be supplied later by stakeholders).

---

## 2. Anti-AI / Human-Crafted Fintech UI Design System
To ensure the website looks like it was engineered by a senior fintech product designer (inspired by **Stripe, Juspay, RazorpayX, and Adyen**) rather than generic AI-generated templates, strictly adhere to these rules:

* **Color Palette (Institutional Finance):**
  * **Canvas Background:** Crisp Off-White / Cool Slate (`#F8FAFC`) and Pure White (`#FFFFFF`) cards—never dark-mode neon gradients.
  * **Primary Brand Color:** Deep Navy / Slate Ink (`#0F172A` & `#1E293B`) for authority and trust.
  * **Accent Color:** Measured Cobalt Blue (`#2563EB`) for primary actions, active states, and interactive routing paths; subtle Emerald (`#059669`) strictly for live status indicators (`Active`, `99.99% Uptime`, `Settled`).
  * **Borders & Dividers:** 1px hairline borders (`#E2E8F0`) instead of heavy drop shadows.
* **Typography & Hierarchy:**
  * Primary UI Font: `Inter` or `Plus Jakarta Sans` with tight tracking (`-0.02em`) on headings.
  * Technical / Financial Data Font: `JetBrains Mono` or `IBM Plex Mono` for API snippets, transaction IDs, routing percentages (`70% / 30%`), and uptime metrics.
* **Anti-AI Layout Rules (CRITICAL):**
  * **NO** generic glowing purple/cyan gradients, floating 3D blobs, or cliché robot/brain icons.
  * **NO** repetitive 3-column generic emoji/icon cards everywhere. Vary section layouts using bento grids, technical architecture diagrams, tabular ledgers, and interactive dashboard previews.
  * **Micro-interactions:** Crisp `150ms` border transitions, subtle active indicator bars (`2px solid #2563EB`), and clean tabular alignment.

---

## 3. Dual Navigation Architecture (Mandatory Requirement)
Unlike standard websites with only a top header, PayFocus requires a synchronized **Top Header + Left Contextual Sidebar** system:

### A. Top Navigation Bar (Sticky, `64px` height)
* **Left:** PayFocus Corporate Wordmark + Geometric Emblem.
* **Center Links (6 Core Items):**
  1. `Home` (`/`)
  2. `Products ▾` (Hover/click dropdown: **Payment Orchestration** `/products/orchestration`, **Payouts Platform** `/products/payouts`)
  3. `Developers` (`/developers` — API documentation hub)
  4. `White Papers` (`/white-papers` — Fintech research & PDF resources)
  5. `About Us` (`/about`)
  6. `Contact` (`/contact`)
* **Right CTA:** `Login` (`/login` — High-contrast subtle outline/slate button for existing merchant portal access).
* **Active State Rule:** The currently active route (or parent `Products` tab when on a product sub-page) MUST be visually highlighted in the top bar.

### B. Left-Hand Contextual Navigation Sidebar (`240px` width on Desktop, collapsible drawer on Mobile)
* Persistent left rail showing the full site hierarchy so users always know their exact location.
* **Auto-Expand Rule:** When the user navigates to `/products/orchestration` or `/products/payouts` (or `/developers`), the parent section in the left sidebar **automatically expands** to show both product links AND internal page anchor jump-links (e.g., *Architecture Flow*, *3-Step Setup*, *Core Capabilities*, *Live Router Preview*).
* **Active Highlight:** Active item features a `#EFF6FF` soft blue pill background, `#2563EB` bold text, and a `3px` left accent border.

---

## 4. Page-by-Page Blueprint & Section Specifications

### Page 1: Home (`/`)
1. **Hero Section (Asymmetric 2-Column Split):**
   * **Left:** Eyebrow badge (`ENTERPRISE PAYMENT INFRASTRUCTURE`), H1: *"Unified Payment Orchestration & 24x7 Automated Payouts"*, concise 2-line subtext, Primary CTA (`Book a Demo`), Secondary CTA (`Explore API Docs`).
   * **Right:** Clean schematic UI widget showing live transaction routing (`Checkout -> PayFocus Router -> Gateway A / Gateway B / UPI`).
2. **Core Products Split (2-Column Architectural Cards):**
   * **Card 1: Payment Orchestration** — Multi-gateway smart routing, auto-fallback cascading, unified collection & 3-way reconciliation. Link: `Explore Orchestration ->`
   * **Card 2: Payouts Platform** — 24x7 IMPS/NEFT/RTGS/UPI transfers, bulk CSV disbursements, automated payout APIs. Link: `Explore Payouts ->`
3. **Trust & Reliability Strip (Trust Bar):**
   * Clean 4-column metric bar separated by hairline vertical dividers: `99.99% API Uptime` | `No-Code Routing Engine` | `PCI-DSS Level 1 Compliant` | `< 120ms Routing Latency`.
4. **Featured White Papers Preview:**
   * 3-column structured editorial grid showcasing latest fintech reports with category tags and `Read White Paper ->` links.
5. **Corporate Footer:**
   * Clean multi-column directory (Products, Developers, Resources, Company, Compliance) + copyright notice.

### Page 2: Payment Orchestration (`/products/orchestration`)
*Reference benchmarks: Juspay & Razorpay Optimizer*
1. **Hero & Interactive Architecture Diagram:**
   * Flow visualization: `Merchant App` $\rightarrow$ `PayFocus Smart Router` $\rightarrow$ `Acquirer A (65%) / Acquirer B (35%) / UPI`.
2. **How It Works (3-Step Horizontal Stepper):**
   * `01. Single API Integration` $\rightarrow$ `02. Plug Existing Gateways` $\rightarrow$ `03. Set No-Code Rules`.
3. **Core Capabilities (2x2 Structured Grid):**
   * **Dynamic Smart Routing:** Route by card network, issuing bank, ticket size, or TDR cost.
   * **Auto-Fallback & Zero Downtime:** Automatic millisecond failover if a primary gateway degrades.
   * **Unified Collection & Reconciliation:** Single normalized ledger for collections, settlements, and refunds across all gateways.
   * **Real-Time Success Rate Analytics:** Live processor health and conversion telemetry.
4. **Interactive Traffic Split Preview Widget:**
   * A realistic functional UI mockup where the user can toggle gateway weights (e.g., Gateway 1 vs Gateway 2 sliders) to demonstrate no-code routing.

### Page 3: Payouts Platform (`/products/payouts`)
*Reference benchmark: RazorpayX*
1. **Hero & Live Batch Card Mockup:**
   * Headline: *"Instant 24x7 Payouts via API, Dashboard, or Bulk Upload"*.
   * Right visual: Clean ledger card showing a simulated vendor batch (`250 Transfers • IMPS/UPI • Settled`).
2. **3 Ways to Disburse (3-Column Grid):**
   * `1. Single Dashboard Transfer` | `2. Bulk CSV / Excel Upload` | `3. Automated Payout APIs`.
3. **Key Payout Capabilities:**
   * All Payment Rails (`IMPS`, `NEFT`, `RTGS`, `UPI`), Instant Beneficiary Verification (`Penny Drop`), Smart Retries & Auto-Reversals, and Real-Time Webhooks.

### Page 4: Developers (`/developers`)
* Clean API documentation skeleton with endpoint sidebar (`Authentication`, `Create Payment Order`, `Configure Routing Rule`, `Initiate Payout`, `Webhooks`), request/response JSON code blocks (`JetBrains Mono`), and copy-to-clipboard buttons.

### Page 5: White Papers (`/white-papers`)
* Category filter tabs (`All`, `Payment Orchestration`, `Payouts`, `Fintech Insights`), clean research cards with reading time & `Download PDF / Read Guide` modal/detail view.

### Page 6: About Us (`/about`), Contact (`/contact`), & Merchant Login (`/login`)
* **About Us:** Company mission, infrastructure reliability stats, and security compliance framework.
* **Contact:** Office details + clean enterprise inquiry form (`Full Name`, `Work Email`, `Company`, `Product Interest` dropdown, `Message`).
* **Login:** Clean, institutional merchant portal login card (`/login`) with Email, Password, and SSO option.

---

## 5. Folder Structure (React + Vite)
```text
src/
├── components/
│   ├── layout/
│   │   ├── TopNavbar.jsx        # Sticky header with active route highlighting & Products dropdown
│   │   ├── LeftSidebar.jsx      # Contextual left navigation with auto-expanding sub-menus
│   │   ├── Footer.jsx           # Clean enterprise footer
│   │   └── MainLayout.jsx       # Wraps TopNavbar + LeftSidebar + Main Content Area
│   └── widgets/
│       ├── RoutingDiagram.jsx   # Interactive/clean payment routing visual
│       └── TrafficSplitter.jsx  # Interactive no-code gateway slider mockup
├── data/
│   └── navigationConfig.js      # Single source of truth for Top Nav + Left Sidebar tree
├── pages/
│   ├── Home.jsx
│   ├── Orchestration.jsx
│   ├── Payouts.jsx
│   ├── Developers.jsx
│   ├── WhitePapers.jsx
│   ├── About.jsx
│   ├── Contact.jsx
│   └── Login.jsx
├── App.jsx                      # React Router setup
└── index.css                    # Tailwind setup + Inter/JetBrains Mono fonts
```

---

## 6. Execution Prompt for Antigravity IDE
Copy and paste the prompt below directly into Antigravity alongside this `PAYFOCUS_WEBSITE_PLAN.md` file:

> **Prompt to Paste in Antigravity:**
> "Read `PAYFOCUS_WEBSITE_PLAN.md` thoroughly and implement the complete React + Vite + Tailwind CSS application skeleton following every architectural and UI rule specified in the file.
> 
> **Key Priorities:**
> 1. **Human-Crafted Fintech Aesthetic:** Strictly avoid generic AI templates (no purple/neon gradients, no floating blobs, no cartoonish icons). Model the visual precision after Stripe, Juspay, and RazorpayX using crisp `#F8FAFC` / `#FFFFFF` surfaces, `#0F172A` slate typography, `#2563EB` cobalt accents, `1px solid #E2E8F0` hairline borders, and `JetBrains Mono` for financial/API data.
> 2. **Synchronized Dual Navigation:** Implement both the sticky `TopNavbar` and the contextual `LeftSidebar` driven by a shared `navigationConfig.js`. Ensure active routes highlight in both places, and when visiting `/products/orchestration`, `/products/payouts`, or `/developers`, the corresponding parent section in the `LeftSidebar` automatically expands to reveal child routes and section anchor links.
> 3. **Complete Working Routes & Interactive Mockups:** Build all pages (`Home`, `Orchestration`, `Payouts`, `Developers`, `White Papers`, `About`, `Contact`, `Login`) with realistic B2B fintech placeholder content, interactive gateway traffic split sliders on the Orchestration page, and clean JSON API snippets on the Developers page.
> 
> Initialize the project structure cleanly so I can run `npm install && npm run dev` immediately on localhost."