# Royal Event Organizer (`@reo20_1`) — Website Development Plan

## 1. Project Goal
Build a single-page, editorial-grade showcase website in **Next.js (App Router) + Tailwind CSS + Framer Motion** for **Royal Event Organizer** (Vellore / Chennai & across Tamil Nadu). The site highlights their end-to-end wedding production, traditional catering, and milestone birthday setups without looking like a generic AI-generated template.

---

## 2. Design & Visual Direction (Non-AI Editorial Standard)
Inspired by **Haritham Events**, **Pranaya Weddings**, **Vermilion Decors**, and **Panda Event Planners**:
* **Unboxed Canvas Layout:** No repetitive bordered cards, rounded text boxes, or drop shadows around paragraphs. Text sits directly on a warm raw-silk ivory background (`#FAF6F0`) and sandstone bands (`#F1EAE0`), structured with fine `1px` hairline dividers.
* **Color Palette:**
  * Background: Raw Silk Ivory (`#FAF6F0`) & Warm Sandstone (`#F1EAE0`)
  * Primary Ink: Deep Temple Charcoal (`#191614`)
  * Accents: Antique Brass (`#9E7432`) & Kumkum Vermilion (`#8C312B`)
* **Typography:** *Cormorant Garamond* (editorial display serif), *Plus Jakarta Sans* (clean body text), and *Noto Serif Tamil* for authentic Tamil script headings (*திருமண முழு பேக்கேஜ்*).

---

## 3. Single-Page Section Breakdown

| Order | Section | Purpose & Visual Treatment |
| :--- | :--- | :--- |
| **01** | **Sticky Minimal Navbar** | `REO` monogram crest, 4 clean section links (*Our Craft, Celebrations, Lookbook, ₹3L Package*), `@reo20_1` Instagram link, and a top `2px` scroll progress hairline. |
| **02** | **Asymmetric Split Hero** | Left: Masked serif headline (*"Your Dream Celebration, Our Royal Responsibility"*), tagline (*"One Team • One Budget • No Stress"*), and open inline stats (`One Team`, `400+ Guests`, `5.0 ★`). Right: Tall arched portal featuring `Entrance.webp` with a counter-parallax inset of `wed6.jpg`. |
| **03** | **Cultural Manifesto Band** | Full-bleed sandstone strip with Tamil script (*உங்கள் திருமணம்... எங்கள் பொறுப்பு!*) paired with a brief statement on stress-free family hospitality. |
| **04** | **Celebration Chapters (01–04)** | Four interactive hairline rows that expand/preview photos on hover: **01. Muhurtham & Temple Mandaps**, **02. Grand Receptions & Stage Craft**, **03. Haldi, Mehendi & Sangeet**, and **04. Milestone Birthdays & 1st Year Parties**. |
| **05** | **Curated Lookbook (15 Photos)** | Filterable 3-column masonry gallery (*All (15)*, *Weddings & Stages (10)*, *Birthdays & Milestones (5)*) with Framer Motion `layoutId` tab indicator and a fullscreen keyboard-navigable lightbox. |
| **06** | **₹3,00,000 Wedding Package** | Printed South Indian wedding invitation ledger (`திருமண முழு பேக்கேஜ்`) detailing the **400-guest dinner (20+ items)**, **200-guest morning tiffin (15+ items)**, Muhurtham & Reception stages, outdoor decor, twin banana trees, Mangala Vathiyam, DJ, 5 stalls, uniformed staff, mini-bus transport (~10 km), and **400 return gifts**. |
| **07** | **Family Stories & Footer** | Three unboxed typographic pull-quotes separated by vertical hairlines, Google Business Profile link, dark charcoal consultation section with architectural underline inputs (UI demo), and a floating WhatsApp/IG action button. |

---

## 4. Local Image Asset Mapping (`public/images/royal/`)
Move your existing `images` folder into `public/images/` so Next.js serves all 15 photos directly:
* **Hero & Feature Slots:**
  * `wed/Entrance.webp` → Primary Hero arch portal
  * `wed/wed6.jpg` → Secondary Hero inset & Reception chapter preview
  * `wed/wed5.jpg` → Muhurtham & Temple Mandap chapter preview
  * `wed/625509619_..._n.webp` → Haldi, Mehendi & Sangeet chapter preview
  * `bd/bd1.webp` → Milestone Birthdays & 1st Year Parties chapter preview
* **Lookbook Gallery (`15 Total`):**
  * **Weddings (`10`):** `Entrance.webp`, `wed5.jpg`, `wed6.jpg`, plus all 7 Instagram `.webp` wedding stage exports inside `wed/`.
  * **Birthdays (`5`):** `bd1.webp`, `bd2.webp`, `bd3.jpg`, plus the 2 Instagram `.webp` birthday exports inside `bd/`.

---

## 5. Animation & Motion Plan (Framer Motion)
* **Curtain-Mask Text Reveals:** Headlines rise cleanly from `y: 100%` inside `overflow-hidden` masks using `[0.22, 1, 0.36, 1]` easing.
* **Scroll-Linked Parallax:** Dual-layer `useScroll` + `useTransform` depth shift on the Hero arch and inset frames.
* **Shared-Element Layout Transitions:** Smooth `layoutId` underline sliding across gallery filter tabs and reflowing masonry items via `AnimatePresence`.
* **Spring Lightbox Modal:** Tactile scale-and-fade gallery preview on image click.

---

## 6. Build & Launch Checklist
1. **Initialize Next.js:** Run `npx create-next-app@latest royal-event-organizer --typescript --tailwind --app --src-dir` and install `framer-motion`.
2. **Add Media:** Copy `images/royal/` into `public/images/royal/`.
3. **Configure Fonts:** Load *Cormorant Garamond*, *Plus Jakarta Sans*, and *Noto Serif Tamil* in `src/app/layout.tsx`.
4. **Build Sections:** Implement `Navbar`, `Hero`, `Manifesto`, `Celebrations`, `Lookbook`, `WeddingPackage`, and `ContactFooter`.
5. **Verify Responsive Polish:** Test mobile drawer, masonry breakpoints, and lightbox touch/keyboard controls before deploying to Vercel.