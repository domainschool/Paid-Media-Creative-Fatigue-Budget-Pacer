You are a Principal Product Designer and Design Systems Architect. 
Your task is to design a comprehensive, production-ready visual design scheme and UI design system for the product we are building
The design system must reflect the core product mission, directly support the user workflow, and translate complex interactions into an intuitive, high-clarity interface.
I am putting some design reference thoughts for design to take some inspiration but consider your expertise and design (not just UI, Experience and Color Scheme and Icons, Imagery etc.) which is best suited for the mission and purpose of this product. Consider these design reference thoughts just to take some inspiration but consider your expertise and design (not just UI, Experience and Color Scheme and Icons, Imagery etc.) which is best suited for the mission and purpose of this product. Override as needed.

Give me design.md file which I can directly feed to AI Builder.
***
### Required Output Format. 
Generate the complete design specification using the following structured sections:
1. Design Concept & Philosophy
- Core Metaphor: The visual concept grounding the interface (e.g., "Command Center," "Frictionless Ledger").
- UX Principles: 3 foundational rules governing every interaction on this platform.
2. Color System & Semantic Tokens
Provide precise Hex / HSL values and usage roles:
- Surface & Backgrounds: Base layer, card/raised layer, overlay.
- Brand Primary & Secondary: Action colors and subtle accents.
- Semantic Signals: Success, Warning, Destructive, Info (tailored to avoid standard generic alerts).
- Text Hierarchy: Primary, secondary, muted, inverse.
- Contrast & Accessibility: Confirm WCAG AAA/AA compliance rationale.
3. Typography & Scale
- Font Families: Primary interface font + Monospace / Display font (if applicable).
- Type Scale Hierarchy: Sizing, weights, letter-spacing, and line-heights for Display, H1-H3, Body, and Caption.
4. Spatial System & Elevation
- Grid & Base Unit: (e.g., 4px / 8px incremental scale).
- Component Spacing & Padding: Internal paddings, margins, gutter sizes.
- Elevation & Depth: Border-radius scale, stroke styles, and shadow/blur tokens (flat, subtle, or layered).
5. Signature UI Components (Tailored to Core Problem)
Detail 2 to 3 custom components built explicitly to solve the app’s primary challenge (e.g., unified triage rail, multi-variable diff viewer, progressive disclosure card). For each:
- Anatomical layout and state behavior (Default, Hover, Active, Disabled).
- How it improves speed, reduces cognitive load, or guides the user.
6. Layout Architecture & Screen Flow Blueprint
- Main Shell Structure: Navigation pattern (sidebar, top bar, rail) and workspace organization.
- Key Screen Walkthrough: Step-by-step UI layout of the primary workflow screen showing how all design tokens combine.
7. Design Rule: Do not use default Shadcn styles. Strictly adhere to the typography, shadow, and border constraints provided in this file.




(OPTIONAL) DESIGN REFERENCE THOUGHTS: 
# Design System Specification: The Neo-Brutalist (Playful & High-Contrast)

> **Best Used For:** Consumer tools, creator platforms, bold portfolios, indie SaaS, community apps

---

### AI Builder System Rule (IMPORTANT)
> **Design System Rule:** Do not use default Shadcn styles, generic Tailwind gray cards, or standard browser defaults. Strictly adhere to the typography, color tokens, spatial density, shadow, and border constraints provided below across every screen and component of the application you build.

---

### 1. Design Concept & Philosophy

- **Core Metaphor:** "Tactile Zine & Mechanical Poster" — Unapologetic, ink-stamped clarity where every interactive surface behaves like a physical card resting boldly on paper.
- **UX Principles:**
  1. Zero Ambiguity Affordance: Interactive elements must announce themselves with thick solid black strokes and hard offset shadows.
  2. Physical Press Feedback: Hovering lifts elements slightly; clicking collapses the offset shadow to 0px so buttons feel mechanically stamped.
  3. Saturated Signal Restraint: Reserve neon accents (hot pink, acid lime, electric violet) for primary actions and badges against a stark warm-cream canvas.

---

### 2. Color System & Semantic Tokens

- **Surface & Backgrounds:**
  - Base Canvas: `#FFFDF0` (HSL 52, 100%, 97%) — Stark pale cream
  - Sidebar / Secondary Surface: `#FFF4B8` (HSL 51, 100%, 86%)
  - Card / Raised Surface: `#FFFFFF` (HSL 0, 0%, 100%) with `2px–4px solid #0A0A0A`
  - Overlay / Modal Backdrop: `rgba(10, 10, 10, 0.75)`
- **Brand Primary & Secondary:**
  - Brand Primary (Action): `#FF2E93` (HSL 331, 100%, 59%) — Hot Pink
  - Brand Secondary (Highlight): `#C4F82A` (HSL 75, 94%, 57%) — Acid Lime
  - Tertiary Accent (Focus/Tag): `#8B5CF6` (HSL 258, 90%, 66%) — Bright Violet
- **Semantic Signals:**
  - Success: `#C4F82A` fill with `#0A0A0A` ink & `2px solid #0A0A0A` border
  - Warning: `#FFD60A` fill with `#0A0A0A` ink
  - Destructive: `#FF3B30` fill with `#FFFFFF` ink
  - Info: `#38BDF8` fill with `#0A0A0A` ink
- **Text Hierarchy:**
  - Primary Text: `#0A0A0A` (Pure Ink Black)
  - Secondary Text: `#262626`
  - Muted / Metadata: `#525252`
  - Inverse Text: `#FFFFFF` on dark ink blocks
- **Contrast & Accessibility:**
  Maintains WCAG AAA (>14:1) for primary black ink on cream/white surfaces and WCAG AA+ (>7:1) for black ink on lime, yellow, and hot pink buttons.

---

### 3. Typography & Scale

- **Font Families:**
  - Display & Headings: `Space Grotesk` (Bold geometric sans-serif)
  - Body Copy: `Space Grotesk` or `Inter`
  - Micro-labels, Metadata, Badges & Tables: `JetBrains Mono`
- **Type Scale Hierarchy:**
  - Display: `40px / 2.5rem`, Weight `700`, Tracking `-0.03em`, Line-height `1.05`
  - H1: `30px / 1.875rem`, Weight `700`, Tracking `-0.03em`, Line-height `1.15`
  - H2: `20px / 1.25rem`, Weight `700`, Tracking `-0.02em`, Line-height `1.25`
  - H3: `16px / 1rem`, Weight `700`, Tracking `-0.01em`, Line-height `1.3`
  - Body: `14px / 0.875rem`, Weight `500`, Line-height `1.5`
  - Caption / Mono Tag: `11px / 0.6875rem`, Weight `600`, Uppercase, Tracking `+0.06em`

---

### 4. Spatial System & Elevation

- **Grid & Base Unit:** 8px base unit (`4px` micro-steps). Strict 12-column responsive grid with exposed structural borders.
- **Component Spacing & Padding:** Card internal padding `20px` (`p-5`), section gaps `20px–24px`, generous button touch targets (`px-4 py-2.5`).
- **Elevation & Depth:** Border-radius is strictly `0px` (`rounded-none`) everywhere. Borders are `2px` to `4px solid #0A0A0A`. Shadows are strictly hard, zero-blur offsets: `shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]` for cards and `shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]` for buttons.

---

### 5. Signature UI Components (Universal Pattern Library)

Apply these core component patterns to whatever domain or product workflow you are building:

#### 1. Hard-Offset Action Button
- **Anatomical Layout:** Sharp rectangle (`rounded-none`), `2.5px solid #0A0A0A`, saturated fill (`#FF2E93` or `#C4F82A`), bold uppercase/title label.
- **State Behavior (Default / Hover / Active / Disabled):** Default: `4px 4px 0 #0A0A0A` shadow. Hover: shifts `translate(-2px, -2px)` with `6px 6px 0 #0A0A0A`. Active: shifts `translate(3px, 3px)` with `0px` shadow. Disabled: `#E5E5E5` fill, dashed black border, no shadow.
- **UX Impact:** Eliminates hesitation by making primary actions unmistakably tactile and clickable.

#### 2. Ink-Framed Data Card
- **Anatomical Layout:** Pure white container with `2.5px solid #0A0A0A`, `5px 5px 0 #0A0A0A` shadow, monospace uppercase eyebrow label, large bold metric, and high-contrast status badge.
- **State Behavior (Default / Hover / Active / Disabled):** Default: crisp static offset. Hover (if interactive): background tints to pale cream or lime accent. Active/Selected: `#C4F82A` header bar.
- **UX Impact:** Creates instant visual chunking so users scan dashboards rapidly without eye strain.

#### 3. Stamped Status Pill
- **Anatomical Layout:** Zero-radius rectangular badge with `2px solid #0A0A0A`, monospace bold text (`10px–11px`), and saturated semantic fill.
- **State Behavior (Default / Hover / Active / Disabled):** Default: solid fill. Filter-Active: inverted `#0A0A0A` fill with `#C4F82A` text.
- **UX Impact:** Prevents status indicators from blending into body text.

---

### 6. Layout Architecture & Screen Flow Blueprint

- **Main Shell Structure:** Boldly partitioned shell: a fixed-width tinted sidebar (`#FFF4B8`) separated by a solid `2.5px` black divider from the warm cream main canvas (`#FFFDF0`). Top action bar integrates status badges and primary CTA.
- **Key Screen Walkthrough:** 1. User lands on the workspace and immediately reads the bold `Space Grotesk` H1 and high-contrast primary CTA. 2. Three ink-framed KPI cards anchor the top fold. 3. Below, a 2:1 split pairs a crisp black-divided list/table with a tactile quick-action form panel.

---

### Reference Inspiration & Boundary Rules

- **Reference Concept:** Gumroad, Figma Config posters, and modern Swiss-punk web zines.
- **What to Take from Reference:** Uncompromising contrast, mechanical shadow physics, sharp geometry, and monospace metadata.
- **What to Avoid / Differentiate:** Do not mix soft blurred drop shadows, pastel gradients, or rounded-xl corners into this system; never default to standard Shadcn subtle gray borders.



