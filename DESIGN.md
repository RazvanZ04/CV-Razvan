---
name: Răzvan Juncu — Portfolio
description: Personal portfolio and CV website for an Economic Informatics student
colors:
  slate-950: "#020617"
  slate-900: "#0f172a"
  slate-800: "#1e293b"
  slate-700: "#334155"
  zinc-300: "#d4d4d8"
  zinc-400: "#a1a1aa"
  zinc-500: "#71717a"
  zinc-600: "#52525b"
  blue-400: "#60a5fa"
  blue-500: "#3b82f6"
  cyan-400: "#22d3ee"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "clamp(3.75rem, 8vw, 6rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 4vw, 2.25rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.5
rounded:
  sm: "4px"
  md: "8px"
  lg: "10px"
  xl: "12px"
  "2xl": "16px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  "2xl": "48px"
  "3xl": "64px"
components:
  button-primary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.slate-950}"
    rounded: "{rounded.xl}"
    padding: "14px 32px"
  button-secondary:
    backgroundColor: "rgba(255,255,255,0.1)"
    textColor: "{colors.zinc-300}"
    rounded: "{rounded.xl}"
    padding: "14px 32px"
  nav-body:
    backgroundColor: "rgba(2,6,23,0.6)"
    rounded: "{rounded.2xl}"
    padding: "12px 24px"
---

# Design System: Răzvan Juncu — Portfolio

## 1. Overview

**Creative North Star: "The Developer's Blueprint"**

A dark, restrained portfolio that prioritizes clarity and substance over decoration. The aesthetic is technical but approachable — a clean workspace rather than a marketing surface. Blue carries the entire accent weight; everything else is slate and zinc.

The design rejects the SaaS landing-page playbook: no gradient text, no glassmorphism defaults, no identical card grids with icon-title-subtitle patterns. Sections breathe with varied vertical rhythm instead of uniform padding. Typography hierarchy is achieved through scale and weight, not decorative labels.

**Key Characteristics:**
- Dark-first palette with a single blue accent
- Two-font system: Space Grotesk for headings, Archivo for body
- Scroll-driven animations with reduced-motion support
- Smooth page transitions via View Transitions API
- Draggable interactive cards with physics-based motion

## 2. Colors

A restrained strategy: deep slate neutrals with one blue accent carrying ≤10% of any surface.

### Primary
- **Digital Blue** (#60a5fa / oklch(0.707 0.165 254.6)): The sole accent color. Used on interactive elements, progress bars, timeline dots, and the aurora background. Its rarity is the point.

### Secondary
- **Cyan Accent** (#22d3ee): Appears only in gradient combinations with blue (progress bars, timeline line). Never used alone.

### Neutral
- **Deep Slate** (#020617): Primary background. The canvas everything sits on.
- **Slate Surface** (#0f172a): Card and elevated surface backgrounds.
- **Slate Border** (#1e293b): Subtle dividers and card borders.
- **Zinc Text Primary** (#d4d4d8): Body text on dark backgrounds.
- **Zinc Text Muted** (#71717a): Secondary text, labels, metadata.

### Named Rules
**The One Voice Rule.** Blue is used on ≤10% of any given screen. Its rarity is the point. If blue appears everywhere, it means nothing.

**The No-Gradient-Text Rule.** Headings and names use solid colors only. Emphasis comes through weight and size, not gradient fills.

## 3. Typography

**Display Font:** Space Grotesk (with system-ui, sans-serif fallback)
**Body Font:** Archivo (with system-ui, sans-serif fallback)

**Character:** A technical pairing — Space Grotesk brings geometric precision to headings, while Archivo provides readable warmth for body copy. Both are sans-serif but distinct enough to create clear hierarchy.

### Hierarchy
- **Display** (600, clamp(3.75rem–6rem), 1.1, -0.02em): Hero name and primary headline. Used once per page.
- **Headline** (600, clamp(1.875rem–2.25rem), 1.2, -0.01em): Section headings. Strong tracking-tight for impact.
- **Title** (600, 1.5rem, 1.4): Card titles and sub-headings within sections.
- **Body** (400, 1rem, 1.75): All descriptive text. Max 65–75ch line length for readability.
- **Label** (500, 0.875rem, 1.5): Skill percentages, metadata, small annotations.

### Named Rules
**The Scale Rule.** ≥1.25 ratio between heading steps. Flat scales are uncommitted and read as template.

**The No-Kicker Rule.** Section headings stand alone without repeated uppercase tracking-widest labels above them. One strong heading, not two.

## 4. Elevation

Flat by default. Shadows appear only as a response to state (hover on cards, draggable elements) or as part of the aurora background effect. Depth is conveyed through tonal layering (slate-950 → slate-900 → slate-800) rather than shadow stacks.

### Shadow Vocabulary
- **Card Hover** (`box-shadow: 0 20px 40px rgba(0,0,0,0.3)`): Appears on draggable card hover. Subtle lift, not dramatic.
- **Button** (`box-shadow: 0 0 24px rgba(255,255,255,0.1)`): Primary button shadow — a faint white glow, not a dark drop shadow.
- **Aurora** (`filter: blur(10px)`): The aurora background uses blur as its depth mechanism, creating a soft atmospheric layer behind content.

### Named Rules
**The Flat-By-Default Rule.** Surfaces are flat at rest. Shadows appear only as a response to state (hover, drag, focus).

## 5. Components

### Buttons
- **Shape:** Rounded-xl (12px radius)
- **Primary:** White background, slate-950 text, 14px 32px padding. Shadow: white/10 glow.
- **Hover / Focus:** -translate-y-0.5 lift, shadow-xl, bg-zinc-100. 200ms transition.
- **Secondary:** White/10 background with backdrop-blur, zinc-300 text, white/10 border. Hover increases to white/15 background.

### Chips / Tags
- **Style:** Slate-800 background, zinc-400 text, rounded-md (8px), px-2.5 py-1, text-xs.
- **Use:** Tech stacks, skill tags within project and timeline cards.

### Cards / Containers
- **Corner Style:** Rounded-2xl (16px radius)
- **Background:** Slate-900 with optional slate-800/60 border
- **Shadow Strategy:** Flat at rest, hover shadow per Elevation section
- **Border:** 1px slate-800/60, transitions to blue-500/30 on hover for interactive cards
- **Internal Padding:** 24px (p-6) standard

### Inputs / Fields
- **Style:** Slate-900 background, slate-800 border, rounded-xl (12px), px-4 py-3
- **Focus:** 2px blue-500/30 ring, border shifts to blue-500/50
- **Placeholder:** Zinc-500

### Navigation
- **Style:** Floating rounded-2xl pill, slate-950/60 background with backdrop-blur-md, white/5 border
- **Scroll State:** On scroll, navbar compresses to 40% width with increased opacity (slate-950/90)
- **Typography:** Space Grotesk, zinc-400 default, white on hover
- **Mobile:** Full-width rounded-2xl with slide-down menu, same color treatment
- **Hover:** White/5 background pill with layoutId animation

### Draggable Cards
- **Shape:** Rounded-2xl (16px), slate-900 background, slate-800/60 border
- **Interaction:** Physics-based drag with spring constraints, 3D tilt on hover (rotateX/Y ±25°)
- **Motion:** Opacity shift on drag, glare overlay follows cursor position
- **Container:** Bounded within parent with calculated constraints based on viewport

### Timeline
- **Line:** 2px wide, slate-700/50 base with blue-to-cyan gradient progress fill
- **Dots:** 16px circles, blue-500 fill with blue-400 border, 30% blue shadow glow
- **Content:** Sticky date labels on desktop, inline on mobile

## 6. Do's and Don'ts

### Do:
- **Do** use blue (#60a5fa) sparingly — on interactive elements, progress indicators, and the aurora effect only.
- **Do** vary section padding (py-40, py-48) for visual rhythm instead of uniform spacing.
- **Do** use solid colors for text emphasis. Weight and size carry hierarchy.
- **Do** keep the navbar floating with proper edge spacing (top-4, mx-4).
- **Do** provide visible focus states on all interactive elements (blue-500/30 ring).
- **Do** respect `prefers-reduced-motion` — disable all animations for users who request it.

### Don't:
- **Don't** use gradient text (`background-clip: text` with gradients). Decorative, never meaningful.
- **Don't** place uppercase tracking-widest labels above every section heading. A single strong heading is enough.
- **Don't** use identical card grids with icon + heading + text patterns. Vary layouts.
- **Don't** use border-left or border-right greater than 1px as a colored accent stripe.
- **Don't** apply glassmorphism as a default treatment. Blur is reserved for the navbar only.
- **Don't** center everything. Left-aligned content with asymmetric layouts feels more designed.
- **Don't** use the same padding everywhere. Rhythm comes from variation.
