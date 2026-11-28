# Shridhar Madival ECE — Cyber-HUD Portfolio Design System

## 1. Overview

This system governs the personal R&D and engineering portfolio of **Shridhar Manjunath Madival** (`https://shridharmadival.in/`), built in the Quantum 3D Cyber-HUD aesthetic established by the extracted ECE R&D token specification.

- **When to use:** Portfolio hero cockpits, hardware/IoT case-study cards, live telemetry skill bars, hackathon validation spotlights, credential vaults, and encrypted contact forms.
- **When not to use:** Dense long-form print documentation or high-ambient-glare white-paper PDFs (use `Shridhar_Madival_ECE_Resume.pdf` for print/ATS workflows).

---

## 2. Tokens and Foundations

All visual properties in `styles.css` reference `:root` custom properties mapped directly to the extracted specification:

| Category | Referenced Tokens |
|----------|-------------------|
| **Brand & Text** | `--primary` (`#00F3FF`), `--secondary` (`#39FF14`), `--color-1` (`#000000`), `--color-7` (`#94A3B8`), `--color-8` (`#9CA3AF`), `--color-14` (`#D1D5DB`), `--color-18` (`#E0E0E0`), `--color-20` (`#FFFFFF`) |
| **Accents & Borders** | `--color-4` (`#BC13FE`), `--color-5` (`#A855F7`), `--color-6` (`#C084FC`), `--color-9` (`#06B6D4`), `--color-11` (`#22D3EE`), `--color-12` (`#4ADE80`), `--color-13` (`#FACC15`), `--color-2` (`#374151`) |
| **Typography** | `--font-display` (`Orbitron`), `--font-mono` (`Roboto Mono`), `--font-sans` (`ui-sans-serif`), `--text-xs` (`8px`) through `--text-10` (`101px`) |
| **Spacing** | `--space-1` (`2px`) through `--space-18` (`104px`) |
| **Radii (Pinned Set)** | `--radius-sm` (`1.85px`), `--radius-md` (`3px`), `--radius-lg` (`3.7px`), `--radius-xl` (`7.4px`), `--radius-5` (`10px`), `--radius-6` (`11.1px`), `--radius-7` (`11.3px`), `--radius-8` (`14.8px`), `--radius-circle` (`50%`), `--radius-10` (`999px`), `--radius-full` (`9999px`) |
| **Elevation** | `--shadow-sm`, `--shadow-md`, `--shadow-lg`, `--shadow-xl`, `--shadow-5` through `--shadow-13` |
| **Motion** | `--duration-fast` (`0.15s`), `--duration-base` (`0.3s`), `--duration-slow` (`0.75s`), `pcbSignal`, `nodePulse`, `scan`, `spin`, `spin-rev`, `float` |

---

## 3. Anatomy and Variants

1. **Navigation Shell (`.nav-shell`):** Fixed glassmorphic container (`--radius-6`, `--surface-glass`), orbital brand avatar (`SM.ECE`), scroll-spy links (`.nav-link`), neon CTA (`.nav-cta-btn`), and mobile drawer (`.mobile-drawer`).
2. **3D Hero Cockpit (`.hero-stage` / `.hero-cockpit`):** Background radar rings (`.radar-sweep`, `.hud-ring`), XL telemetry pods (`.telemetry-pod`), extruded 3D letter rows (`.char-3d`), typewriter terminal (`.terminal-bar`), corner-bracket CTAs (`.hud-btn--cyan`, `.hud-btn--green`), and conic-spinning spotlight badges (`.conic-spotlight-card`).
3. **Project & Credential Cards (`.project-card`, `.cert-card`):** Glassmorphic `.tilt-card` + `.holo-shimmer` surface, status badge, media viewport or icon medallion, sentence-case body summary, token-styled tags, and un-nested action triggers.
4. **Case-Study & Diagnostic Modals (`.hud-modal-backdrop` / `.hud-modal-dialog`):** Accessible dialog overlay with focus return, `Escape` dismissal, schematic rendering, and Formspree telemetry status banners.

- **Responsive Breakpoints:** Verified from `360px` single-column mobile up to `1440px+` desktop cockpit with XL telemetry pods (`>=1280px`).

---

## 4. States and Interactions

| State | Visual & Behavioral Specification |
|-------|-----------------------------------|
| **Default** | `--surface-glass` panel with `--border-glass` (`1px`) and `--shadow-12`. |
| **Hover** | Border shifts to `--primary` or `--secondary`; `.holo-shimmer` sweeps across card; `.tilt-card` applies 3D perspective tilt on fine pointers. |
| **Focus-Visible** | `2px` (`--space-1`) solid `--secondary` outline with `--space-2` offset and `--shadow-8` glow (>= 3:1 contrast against `--color-1`). |
| **Active** | Subtle `scale(0.97)` tactile press feedback; HUD cursor emits `.cursor-click-pulse`. |
| **Loading** | Submit button sets `disabled` + `aria-busy="true"`, label updates to `ENCRYPTING & TRANSMITTING...`. |
| **Success / Error** | `role="status"` `aria-live="polite"` `.form-status-banner` renders neon-green confirmation or direct email fallback. |
| **Empty / Filtered** | Category toolbar (`projects.html`) toggles `aria-pressed` and cleanly filters matching domain cards. |

---

## 5. Accessibility

- **Skip Navigation:** `.skip-link` jumps straight to `#main-content` on first `Tab` press.
- **Contrast:** Body copy (`#D1D5DB` / `#E0E0E0`) and primary accents (`#00F3FF` / `#39FF14`) exceed 11:1 contrast on `#000000` void surfaces.
- **Keyboard Operability:** Full `Tab` order, `Enter`/`Space` activation on `<button data-case="...">` triggers, `Escape` closes splash, mobile menu, and modals, returning focus to the invoking control.
- **Motion Safety:** `@media (prefers-reduced-motion: reduce)` halts continuous loops, disables 3D tilt repulsion, and reveals all scroll sections immediately.

---

## 6. Content Guidelines

- **Sentence Case Body Copy:** All bio paragraphs, project descriptions, experience bullets, and modal dossiers use clear sentence case.
- **Acronyms & HUD Indices:** Reserve uppercase for engineering acronyms (`ECE`, `IoT`, `PWM`, `MOSFET`, `VTU`, `KSP`, `DPDP`, `GATE`) and short HUD telemetry headers (`// 01. IDENTITY`, `SM.ECE`).
- **Concise Engineering Voice:** Lead with what was built, the hardware/software stack, and real-world impact.

---

## 7. Anti-Patterns

- **Nesting interactive controls:** Never wrap a `<button>` inside an `<a>` tag (e.g., inside `.project-hover-overlay`, keep `<a>` live links and `<button data-case>` triggers as sibling elements).
- **Hardcoding off-palette hexes or arbitrary radii:** Never introduce warm beige/slate-blue surfaces or unpinned border radii outside `:root`.
- **Pointer-only affordances:** Never hide critical project links behind hover-only overlays without `:focus-within` visibility and footer icon links.
- **Unbounded uppercase paragraphs:** Never set multi-line descriptions in `text-transform: uppercase`, which degrades readability and violates the typography rules.
