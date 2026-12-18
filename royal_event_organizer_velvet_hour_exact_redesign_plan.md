# Royal Event Organizer (REO) — Exact Velvet Hour Template Clone Plan

**Branch:** `feat/velvet-hour-redesign`  
**Preview URL:** `https://royaleventorg-v2.vercel.app/`  
**Source of Truth:** Attached screen recording (`Velvet Hour _ Event planning for weddings and celebrations.mp4`)

> **CRITICAL RULE:** Do **NOT** use the old REO colors (`#F7F1E5`, `#1D1714`, `#8F2D1E`, `#CFA65B`, `#234232`), old REO fonts (`Bodoni Moda` / `Jost`), or old REO layout rhythm. Match **Velvet Hour's exact color palette, typography, spacing, button geometry, animations, and scroll transitions** 1:1 from the video. Only swap in **Royal Event Organizer's** copy, contact details (`+91 93617 24521`, `royaleventorganizer@gmail.com`, Vellore, Tamil Nadu), and **real photos from `public/images/`**.

---

## 1. Exact Velvet Hour Design System (From Video)

### Color Palette
* **Dark Band Background (Espresso Black):** `#14100E`
* **Light Band Background (Warm Cream):** `#F5EFE8`
* **Soft Light Card Surface:** `#ECE4DA`
* **Primary Accent / CTA (Burnt Vermilion-Orange):** `#D94A1E` (buttons, active dots, active FAQ text, `Most chosen` badge, checkmarks on dark card)
* **Light Ink (on Dark):** `#FFFFFF` / `#F5EFE8` / muted `#B5ACA4`
* **Dark Ink (on Light):** `#14100E` / muted `#5C534C`
* **Hairline Dividers:** `rgba(255,255,255,0.12)` on dark, `rgba(20,16,14,0.12)` on light

### Typography Pairing
* **Display Headlines, Numbers & UI (Geometric Sans-Serif):** `Plus Jakarta Sans` or `Inter` (bold, tight tracking `-0.03em` for `UNFORGETTABLE EVENINGS`, section headings, and prices)
* **Brand Wordmark, Statement Band, Marquee & Ticket Banner (Editorial Italic Serif):** `Instrument Serif` or `Cormorant Garamond` (italic for *Velvet Hour*-style wordmark, large statement sentences, marquee labels, and the oversized footer ticket)
* **Tabular Numerals:** `tabular-nums` on slide counters (`01 / 04`), timestamps, and pricing

### Signature Button & Card Language
* **Primary CTA (`Plan your event ↗`):** Solid `#D94A1E` rectangle with a subtle dark/tinted square `↗` icon badge pinned to the right edge inside the button.
* **Secondary CTA (`Meet the studio ↗`, `All services ↗`, `All events ↗`, `Ask us anything ↗`):** Light/cream rectangular button paired next to a crisp dark square `↗` icon box (`#14100E` with white arrow).
* **Card Corners:** Smooth modern rounding (`rounded-2xl` / `16px` on wide showcase cards, accordion panels, testimonial photos, and pricing cards).
* **Section Eyebrows:** Tiny `#D94A1E` dot + clock timestamp + short label (`• 18:30 The studio`, `• 19:00 What we plan`, `• 20:30 Selected evenings`, `• 22:00 Kind words`, `• 22:45 Ways to work with us`, `• 23:30 Good questions`, `• 02:00 Last call`).

---

## 2. Exact Section-by-Section Layout, Animations & Transitions

### 00. Sticky Adaptive Navbar
* **Left:** Italic serif logo wordmark (`Royal Event`).
* **Center:** 4 concise links (`Services`, `Events`, `Studio`, `Journal` or `Packages`).
* **Right:** Solid `#D94A1E` **`Plan your event ↗`** button with dark square arrow badge.
* **Transition:** Smoothly switches background and text contrast when scrolling from the dark Hero over light cream bands and back.

### 01. Hero with Radial Thumbnail Dial (`00:00 – 00:10`) — **Dark `#14100E`**
* **Layout:** Full-bleed background photo (`Entrance.webp` and 3 other real photos from `public/images/`) with massive stacked sans-serif headline **`UNFORGETTABLE` / `CELEBRATIONS`**.
* **Bottom-Left:** Large slide counter (`01 / 04` → `04 / 01`) with `tabular-nums`.
* **Bottom-Center:** Circular micro social icons (Instagram, WhatsApp, Google Business).
* **Right Side:** Interactive **circular radial dial** with orbiting circular photo thumbnails.
* **Animations & Transitions:**
  * Clicking an orbiting thumbnail smoothly **rotates the radial dial**, **crossfades + scales** the full-bleed background photo, and **slides/fades** the right-aligned category title and 2-line description (*Muhurthams & Weddings*, *Grand Receptions*, *400-Guest Virundhu*, *Milestones & Birthdays*).
  * Subtle auto-advance timer with smooth progress/transition between slides.

### 02. Statement Band with Inline Photo Pills & Marquee (`• 18:30 The studio`) — **Dark `#14100E`**
* **Layout:** Huge editorial serif statement with **rounded inline event photos** embedded directly inside the text line:
  > *"We plan [photo] weddings, milestone parties [photo] and family nights [photo] for people who would rather be guests [photo] at their own event."*
* **Bottom-Right:** Short studio note (`"Since 2014 our planners and crew have delivered 250+ celebrations across Vellore and Tamil Nadu. One team holds the venue, vendors, timeline and every detail."`) + **`Meet the studio ↗`** button.
* **Animation (Bottom Strip):** Endless **smooth horizontal marquee** scrolling italic serif labels separated by subtle hairlines & small `#D94A1E` captions (`Venue scouting · 10 months out`, `Vendor contracts · 6 months out`, `Stage & Menu · 3 months out`, `Run of show · Wedding day`).

### 03. Expandable Vertical Accordion Cards (`• 19:00 What we plan`) — **Light `#F5EFE8`**
* **Layout:** Split header (left title: `Every kind of celebration, planned end to end.`; right summary + **`All services ↗`** button).
* **Below:** **5 numbered vertical panels (`01` to `05`)** side by side:
  * `01` — **Weddings & Muhurthams**
  * `02` — **Private Celebrations**
  * `03` — **Grand Receptions & Galas**
  * `04` — **Feast & Hospitality**
  * `05` — **Destination Weddings**
* **Transition:** Hovering or clicking any vertical strip smoothly **expands its flex-grow width** (`transition: flex 0.6s cubic-bezier(0.22, 1, 0.36, 1)`) to reveal full real photography, title, 2-line description, and a circular `#D94A1E` **`↗`** button (clicking opens the photo-rich detail view). Collapsed strips show only their number and rotated vertical title.

### 04. Full-Bleed Sticky Stacking Pages Showcase (`• 20:30 Selected evenings`) — **Dark `#14100E`**
* **CRITICAL FIX (Do NOT place cards side-by-side in a grid!):**
  * Match the video (`00:36 – 00:45`) where each wide rounded showcase card spans **full container width** and transitions **like overlapping stacked pages** as you scroll vertically!
* **How to Build the Transition:**
  * Use `position: sticky; top: 88px` (with subtle staggered `top` offsets per card) inside a tall scroll wrapper, paired with **scroll-linked subtle scale-down (`scale: 1 → 0.95`) and dimming** on the previous card as the next full-width card slides up smoothly over it (like turning/stacking physical editorial pages).
  * Each card displays a top-left translucent category pill (`Wedding`, `Private celebration`, `Reception`), full-bleed real photo from `public/images/`, bottom-left bold title + 2-line description, and subtle venue/guest/year pills on the bottom left + `→` circle button on the bottom right.

### 05. Alternating Vertical Process Timeline (No Header Eyebrow, `00:45 – 00:49`) — **Light `#F5EFE8`**
* **Layout:** Thin vertical center line spanning top to bottom with `#D94A1E` glowing milestone dots.
* **Steps alternate left / right** with **circular cropped real event photos** beside each stage:
  * `01 · Week 1` — **First Conversation** (Date, venue, guest count & budget)
  * `02 · Week 2` — **Concept and Mood** (Palettes, mandap/stage sketches, menu & floral lookbook)
  * `03 · Months 1 to 6` — **Planning and Suppliers** (Contracts, tastings, timelines & guest logistics)
  * `04 · Final Week` — **Rehearsal and Run of Show** (Minute-by-minute plan & vendor cueing)
  * `05 · Day Of` — **The Celebration Itself** (Single-team execution from setup to final send-off)
* **Animation:** Timeline progress line fills with `#D94A1E` as the user scrolls down, and each milestone dot + photo fades and slides into place on scroll.

### 06. Split Editorial Testimonial Carousel (`• 22:00 Kind words`) — **Dark `#14100E`**
* **Layout:** 2-column split:
  * **Left:** Oversized `#D94A1E` opening quote mark (`“`), large clean sans-serif quote text, client circular avatar + name/event/city, and circular **`←` / `→`** arrow buttons with slide counter (`01 / 03` → `03 / 03`).
  * **Right:** Tall `rounded-2xl` real celebration portrait matching the active quote.
* **Transition:** Smooth crossfade + subtle vertical slide on quote text and smooth fade/scale transition on the right portrait image when switching slides.

### 07. 3-Tier Transparent Pricing Row (`• 22:45 Ways to work with us`) — **Light `#F5EFE8`**
* **Layout:** Split header (`Choose how much of the celebration we carry.` left, transparent fee promise right).
* **3 Equal-Width Cards:**
  1. **Day of Coordination** (`From ₹75,000` or bespoke label) — Light card (`#ECE4DA`), checkmark list, **`Book coordination ↗`**
  2. **Partial Planning** (`From ₹1.5L`) — Light card (`#ECE4DA`), checkmark list, **`Plan with us ↗`**
  3. **Full Planning and Design** (`From ₹3L`) — **Dark inverted card (`#14100E`)** with solid `#D94A1E` **`Most chosen`** pill badge, `#D94A1E` checkmarks, and solid `#D94A1E` **`Start planning ↗`** button.
* **Transition:** Crisp hover lift and subtle border/shadow transition on each card.

### 08. Sticky Split FAQ Accordion (`• 23:30 Good questions`) — **Light `#F5EFE8`**
* **Layout:** Left sticky column (`Things people ask before they book.` + **`Ask us anything ↗`** linking to `https://wa.me/919361724521`). Right column with hairline-divided questions.
* **Transitions:**
  * Clicking a question smoothly expands/collapses its answer (`height` + `opacity` transition).
  * Active question title transitions to `#D94A1E`, and its right-side circle flips from light **`+`** to solid `#D94A1E` **`−`**.

### 09. Footer & Oversized Perforated Ticket Banner (`• 02:00 Last call`) — **Dark `#14100E`**
* **Top Half:** Left headline (`Have a celebration in mind? Let us plan it.` + solid `#D94A1E` **`Plan your event ↗`** button triggering WhatsApp/brief). Right 3 clean columns:
  * **Explore:** Services, Events, Studio, Packages
  * **Say hello:** `royaleventorganizer@gmail.com`, `+91 93617 24521`, Vellore, Tamil Nadu
  * **Follow:** Instagram, WhatsApp, Google Business
* **Bottom Half (Signature Banner):** Full-width warm cream (`#F5EFE8`) **perforated ticket card** with semicircular top/bottom/side notches and a dashed vertical tear line:
  * **Left Stub:** Oversized italic serif wordmark **`Royal Event`**
  * **Right Stub:** `Admit one` / **`06:00`** / `Vellore, Tamil Nadu`

---

## 3. Verification & Push Checklist
1. Verify **every single section** uses the exact Velvet Hour `#14100E` / `#F5EFE8` / `#D94A1E` palette (zero old REO colors remaining).
2. Confirm **`• 20:30 Selected evenings`** renders as **full-width sticky stacking page cards** (NOT a side-by-side grid) with smooth scroll-linked transitions.
3. Confirm the **Hero Radial Dial**, **Infinite Marquee**, **5-Panel Expandable Accordion (`01–05`)**, **Scroll-Progress Center-Line Timeline**, **Testimonial Carousel (`01 / 03`)**, and **FAQ Accordion** all animate smoothly at 60fps on desktop (`1440×900`) and mobile (`390×844`).
4. Confirm all images load cleanly from `public/images/` (including `Entrance.webp`).
5. Run `npx tsc --noEmit`, `npm run lint`, and `npm run build`, then commit and push to `feat/velvet-hour-redesign` so **`https://royaleventorg-v2.vercel.app/`** updates automatically.