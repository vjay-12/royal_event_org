# Royal Event Organizer (REO) — Velvet Hour Template Redesign Plan

**Branch:** `feat/velvet-hour-redesign`  
**Deployment:** Separate Vercel Preview URL (do NOT push to `main` until approved)  
**Design Reference:** Attached screen recording (`Velvet Hour _ Event planning for weddings and celebrations.mp4`)  
**Rule:** Use existing **Royal Event Organizer** content, copy, palette, typography, and real event photography from `public/images/` wherever available. For sections/features that do not yet exist in our site (e.g., Hero Radial Switcher, Inline-Photo Statement, Vertical Accordion Panels, Process Timeline, FAQ Accordion, Perforated Ticket Footer), **follow the Velvet Hour video template layout, motion, and hierarchy faithfully**, adapted to our Vellore/Tamil Nadu wedding context.

---

## 1. Visual System & Global Tokens

### Color Palette (Alternating Light / Dark Rhythm)
Keep the crisp light-to-dark alternating band cadence from Velvet Hour mapped to our REO palette:
- **Light Canvas (Chettinad Silk):** `#F7F1E5`
- **Soft Card Surface (Limestone Sand):** `#EDE3D2`
- **Dark Canvas (Aged Teakwood):** `#1D1714`
- **Primary Accent / CTA (Temple Sindoor):** `#8F2D1E` (replaces Velvet Hour's burnt vermilion-orange)
- **Brass Highlights / Hairlines:** Champagne Brass `#CFA65B` / Antique Brass `#9A7234`
- **Trust Badge / WhatsApp Accent (Vaazhai Leaf):** `#234232`
- **Light Ink on Dark:** `#F7F1E5` / `#EDE3D2`
- **Dark Ink on Light:** `#211B18` / `#5C534C`

### Typography
- **Editorial Display / Italic Serif / Brand Wordmark:** `Bodoni Moda` (headings, statement band, marquee labels, oversized footer ticket wordmark)
- **Body / UI / Nav / Eyebrows / Numbers:** `Jost` (clean geometric sans-serif, `tabular-nums` for counters and prices)

### Signature Motif — Time-Stamped Section Eyebrows
Adopt Velvet Hour's signature storytelling cadence by placing a tiny `#8F2D1E` dot + clock timestamp eyebrow at the top of each major section:
- `• 06:00` — **Muhurtham & Hero**
- `• 07:30` — **Our Craft & Studio**
- `• 10:00` — **What We Plan** (Expandable Occasion Accordion)
- `• 13:00` — **Selected Celebrations** (Real Lookbook Showcase)
- `• 16:00` — **How We Execute** (Alternating Vertical Timeline)
- `• 19:30` — **Kind Words** (Family Stories Carousel)
- `• 21:00` — **Ways to Work With Us** (Transparent Turnkey Packages)
- `• 22:00` — **Good Questions** (Sticky Split FAQ Accordion)
- `• 23:30` — **Private Consultation & Ticket Footer**

### Button & Corner Discipline
- Subtle architectural rounding on buttons/inputs (`rounded-[4px]`) and cards/frames (`rounded-[6px]`).
- Pair text labels with sharp square arrow icon badges (`↗` / `→`), matching Velvet Hour's primary vermilion/sindoor button style.

---

## 2. Section-by-Section Architecture

### Section 0: Adaptive Sticky Navbar
- **Left:** Custom **REO** crown emblem + `ROYAL EVENT ORGANIZER` / `Vellore, Tamil Nadu`.
- **Center (4–5 concise links):** `Services`, `Celebrations`, `Process`, `Packages`, `FAQ`.
- **Right:** Solid **Temple Sindoor (`#8F2D1E`)** CTA button reading `PLAN YOUR EVENT ↗` (with a dark inner arrow box, smooth-scrolls to `#contact`).
- **Behavior:** Translucent Aged Teakwood (`#1D1714`) over the hero, transitioning smoothly to Chettinad Silk (`#F7F1E5`) with a subtle hairline border on scroll.

### Section 1: Full-Screen Hero with Radial Thumbnail Dial (`• 06:00`) — **Dark**
- **Follow Video Template (00:00–00:10):**
  - Massive stacked headline left: `UNFORGETTABLE` / `CELEBRATIONS` (or `Your Dream Celebration, Our Royal Responsibility` adapted to the bold stacked scale).
  - Bottom-left slide counter: `01 / 04` (updates dynamically with `tabular-nums`).
  - Bottom-center micro social links (Instagram, WhatsApp, Google Business).
  - **Right-side circular radial dial** displaying 4 orbiting real photo thumbnails from `public/images/`:
    1. `Entrance.webp` — **Muhurtham & Entrances** (leveled orientation, warm peach drapes & chandeliers)
    2. Real stage/mandap photo — **Mandap & Stage Craft**
    3. Real dining/feast photo — **400-Guest Virundhu Hospitality**
    4. Real reception/birthday photo — **Receptions & Milestones**
  - Clicking any orbiting thumbnail smoothly rotates the dial, crossfades the full-bleed background photo, and updates the bottom-right category title and 2-line description.
  - Ensure a smooth left-side Aged Teakwood (`#1D1714`) gradient blend so headlines stay crisp.

### Section 2: Inline-Photo Statement Band & Marquee (`• 07:30`) — **Dark**
- **Follow Video Template (00:10–00:14):**
  - Large `Bodoni Moda` editorial statement weaving small rounded horizontal **real event photos** directly inside the sentence:
    > *"We plan [photo] Muhurtham mandaps, [photo] 400-guest feasts and [photo] milestone celebrations for families [photo] who would rather be guests at their own wedding."*
  - **Bottom-right credential block:** Existing Vellore proof copy (`10+ Years · 250+ Celebrations · 400+ Guest Capacity`, *"உங்கள் திருமணம்... எங்கள் பொறுப்பு!"*) + compact button `MEET THE STUDIO ↗`.
  - **Bottom scrolling marquee strip:** Italic `Bodoni Moda` service labels separated by subtle brass dividers: `Mandap Architecture · Traditional Banana-Leaf Feast · 4K Candid & Video · Mangala Vathiyam · Return Thamboolam`.

### Section 3: Expandable Vertical Accordion Cards (`• 10:00 What We Plan`) — **Light**
- **Follow Video Template (00:14–00:36):**
  - Header split: Left title (`Every kind of celebration, planned end to end.`), right short intro + `ALL DETAILS ↗` button.
  - **4 or 5 numbered vertical panels (`01` to `04`):**
    - `01` — **Muhurtham & Wedding**
    - `02` — **Grand Reception**
    - `03` — **Feast & Hospitality**
    - `04` — **Birthdays & Family Milestones**
  - Hovering or clicking any panel smoothly expands it horizontally to reveal the real photo from `public/images/`, concise description, and a circular **Temple Sindoor (`#8F2D1E`)** `↗` button that opens the existing **photo-rich Chapter Detail View** (no literal 26-letter A–Z grid).

### Section 4: Selected Celebrations Showcase (`• 13:00 Selected Celebrations`) — **Dark**
- **Follow Video Template (00:36–00:45):**
  - Header split: `Celebrations we have crafted, from first sketch to final blessing.` + `VIEW LOOKBOOK ↗`.
  - Vertically stacked, wide rounded showcase cards using **real event photography** from `public/images/`, with a subtle category badge top-left and title/location/guest-count caption bottom-left (e.g., *Grand Entrance & Chandelier Walkway — Vellore*, *Traditional Mandap & Jasmine Stage — Katpadi*, *400-Guest Evening Reception Feast — Vellore*).

### Section 5: Alternating Vertical Process Timeline (`• 16:00 How We Execute`) — **Light**
- **Follow Video Template (00:45–00:49):**
  - Thin vertical center line with glowing `#8F2D1E` milestone dots.
  - Alternating left/right circular cropped event photos + clean timeline copy:
    - `01 · Week 1` — **Date & Mandapam Check** (Instant availability across Vellore & nearby towns)
    - `02 · Week 2–4` — **Stage & Menu Blueprint** (Custom mandap sketches, floral palette & 20+ item menu)
    - `03 · Final Week` — **Rehearsal & Vendor Cueing** (Single floor manager briefs every vendor & musician)
    - `04 · Muhurtham Day` — **Single-Team Execution** (Zero stress for parents from welcome garland to return thamboolam)

### Section 6: Split Testimonial Carousel (`• 19:30 Kind Words`) — **Dark**
- **Follow Video Template (00:49–01:02):**
  - Left column: Oversized `#8F2D1E` quote mark, editorial quote text from real/existing client stories, avatar + name/event/city, and circular `← / →` controls with `01 / 03` counter (`tabular-nums`).
  - Right column: Tall rounded real celebration portrait matching the active testimonial.

### Section 7: Transparent Turnkey Packages (`• 21:00 Ways to Work With Us`) — **Light**
- **Follow Video Template (01:02–01:07) using REO pricing:**
  - Header split: `Choose how much of the celebration we carry.` left + transparent fee promise (`Zero hidden vendor markups`) right.
  - 3 equal-width cards:
    - **Intimate Muhurtham** (`150–200 Guests · Bespoke Scale`) — light card (`#EDE3D2`)
    - **Signature Turnkey Suite** (`Starts From ₹3L · 300–400 Guests`) — **dark inverted card (`#1D1714`)** with `#CFA65B` / `#8F2D1E` `Most chosen` badge and checkmark inclusions (Mandap & Stage, 400-Guest Feast, Photo/Video + Nadaswaram, Dedicated Floor Manager)
    - **Grand Two-Day Celebration** (`400+ Guests · Custom Bespoke`) — light card (`#EDE3D2`)

### Section 8: Sticky Split FAQ Accordion (`• 22:00 Good Questions`) — **Light**
- **Follow Video Template (01:07–01:11):**
  - Left sticky heading: `Things families ask before they book.` + `ASK US ON WHATSAPP ↗` button (links to `https://wa.me/919361724521`).
  - Right hairline-divided `+ / −` accordion (active question turns `#8F2D1E` with a solid `#8F2D1E` `−` circle):
    1. *How far in advance should we book our Muhurtham date?*
    2. *Do you handle both Muhurtham and evening Reception?*
    3. *What is included in the Starts From ₹3L turnkey package?*
    4. *Do you travel across Vellore, Katpadi, Arcot, Ambur & Tirupattur?*
    5. *Can we customize the menu and stage design?*
    6. *Who coordinates everything on the wedding day itself?*

### Section 9: Private Consultation & Perforated Ticket Footer (`• 23:30`) — **Dark**
- Keep a compact **Interactive Celebration Brief** trigger/drawer or link to `/#contact` so families can still send a pre-filled WhatsApp brief to `+91 93617 24521`.
- **Follow Video Template (01:11–01:17):**
  - Top half: Headline (`Have a celebration in mind? Let us plan it.` + solid `#8F2D1E` `PLAN YOUR EVENT ↗` button) on left, and 3 clean columns (`Explore`, `Say hello`: `+91 93617 24521`, `royaleventorganizer@gmail.com`, `Vellore, Tamil Nadu`, `Follow`: Instagram, WhatsApp, Google Business) on right.
  - Bottom half: **Full-width cream (`#F7F1E5`) perforated "Muhurtham Pass" ticket banner** with semicircular side notches, dashed vertical tear line, oversized italic `Bodoni Moda` wordmark **`Royal Event`** on the left, and a ticket stub reading **`Admit one / 06:00 / Vellore, Tamil Nadu`** on the right.

---

## 3. Existing Site Details to Preserve
- **Phone / WhatsApp:** `+91 93617 24521` (`https://wa.me/919361724521`)
- **Email:** `royaleventorganizer@gmail.com`
- **Location:** Vellore, Tamil Nadu, India (serving Katpadi, Ranipet, Arcot, Ambur, Tirupattur)
- **Floating Direct WhatsApp Quick-Chat Widget:** Keep accessible across all sections.
- **Real Photography:** Use **only** real images from `public/images/` (including `Entrance.webp`). Zero external stock URLs or broken placeholders.

---

## 4. Implementation Workflow & Vercel Preview Deployment
1. **Create & Switch Branch:**
   ```bash
   git checkout -b feat/velvet-hour-redesign
   ```
2. **Build Section by Section** using the attached screen recording for motion timing, spacing, and transitions (Framer Motion / smooth CSS transitions).
3. **Preserve Existing Interactive Features:**
   - Photo-rich Chapter Detail View (when clicking any card in `What We Plan`)
   - Pre-filled WhatsApp booking links across Hero, Packages, FAQ, and Floating Widget
4. **Verify & Cleanup:**
   - Test desktop (`1440×900`) and mobile (`390×844`) for zero horizontal overflow, zero broken `public/images/` paths, smooth animations, and crisp contrast across alternating light/dark bands.
   - Run `npx tsc --noEmit`, `npm run lint`, and `npm run build`.
5. **Commit & Push to Trigger Vercel Preview:**
   ```bash
   git add -A
   git commit -m "feat(redesign): implement Velvet Hour editorial layout with REO branding and real photography"
   git push -u origin feat/velvet-hour-redesign
   ```
   Confirm the new **Vercel Preview Deployment URL** is live before merging anything to `main`.