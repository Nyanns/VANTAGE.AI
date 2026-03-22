# Design System Specification

## 1. Overview & Creative North Star: "The Tactical Intelligence Agency"

This design system is built to transform raw football data into elite scouting intelligence. We are moving away from the "generic dashboard" aesthetic toward a **High-End Editorial Technical** experience. 

The Creative North Star is **"The Tactical Intelligence Agency."** Think of a high-tech war room—authoritative, sleek, and hyper-focused. The UI should feel like a custom-built instrument, not a website. We achieve this through:
*   **Intentional Asymmetry:** Breaking the 12-column grid to create "focal points" for key player metrics.
*   **Tonal Depth:** Replacing harsh borders with layered dark surfaces to create a sense of infinite digital space.
*   **Data as Art:** Visualizing complex AI predictions with a "Moneyball" level of precision, using high-contrast accents against a deep obsidian void.

---

## 2. Colors: Obsidian Depth & Kinetic Accents

Our palette is designed for prolonged analysis in low-light environments. It prioritizes legibility and visual hierarchy through luminosity rather than hue.

### The "No-Line" Rule
**Explicit Instruction:** Do not use `1px` solid borders to separate sections. Boundaries are defined exclusively through background shifts. For example, a `surface-container-low` section should sit directly on a `surface` background. If you feel the need for a line, use a 32px vertical gap (`spacing-8`) or a 5% opacity shift instead.

### Surface Hierarchy & Nesting
Treat the UI as a series of stacked, semi-translucent plates.
*   **Base Layer:** `background` (#111318) - The absolute floor.
*   **Section Layer:** `surface-container-low` (#1a1c20) - Used for large content areas.
*   **Action Layer:** `surface-container-high` (#282a2e) - Used for interactive cards and data modules.
*   **Focus Layer:** `surface-container-highest` (#333539) - Used for active states or "hovered" intelligence.

### The "Glass & Gradient" Rule
Floating elements (Modals, Hover-cards, Dropdowns) must use **Glassmorphism**. Apply `surface-container-lowest` with a `backdrop-blur` of 20px and a 10% opacity. 

**Signature Texture:** Primary CTAs should utilize a linear gradient from `primary` (#e9feff) to `primary-container` (#00f5ff) at a 135-degree angle. This provides a "kinetic" energy that flat colors lack.

---

## 3. Typography: Technical Authority

We pair the high-utility **Inter** with the structural precision of **Space Grotesk** to balance "Data" with "Direction."

*   **Display & Headlines (Space Grotesk):** Used for player names, scout rankings, and "Big Data" numbers. Its geometric nature feels engineered and authoritative.
*   **Body & Titles (Inter):** Used for scout reports and table data. Inter’s tall x-height ensures readability even at `body-sm` (0.75rem) in dense attribute tables.
*   **The "Technical" Mono:** Use `label-md` and `label-sm` for AI confidence scores and market values. This creates a "terminal" feel that signals the data is being generated in real-time by the AI engine.

---

## 4. Elevation & Depth: Tonal Layering

We reject the traditional drop shadow. To create "lift," we use light, not darkness.

*   **The Layering Principle:** Depth is achieved by "stacking." A `primary-container` element (Electric Cyan) should naturally feel "closer" to the user than a `surface-dim` element because of its high luminosity.
*   **Ambient Glow:** For floating modals, use an "Ambient Shadow." Instead of a black shadow, use a diffuse 40px blur of `primary` (#00f5ff) at 4% opacity. This mimics the light emitted from a high-tech screen.
*   **The "Ghost Border" Fallback:** If a container requires a boundary (e.g., in a complex radar chart), use the `outline-variant` token at 15% opacity. It should be felt, not seen.

---

## 5. Components: Engineered Primitives

### Buttons
*   **Primary:** Gradient fill (`primary` to `primary-container`), black text (`on-primary-fixed`), `rounded-sm`. 
*   **Secondary:** Ghost style. No fill. `Ghost Border` (15% opacity `outline-variant`). Text in `primary-fixed`.
*   **States:** On hover, primary buttons should emit a subtle `primary` outer glow (8px blur).

### Data Cards
*   **Construction:** Use `surface-container-low`. No borders.
*   **Separation:** Instead of dividers, use a `surface-container-high` header area to anchor the title.
*   **Spacing:** Use `spacing-5` (1.1rem) for internal padding to give data "room to breathe."

### Input Fields
*   **Base State:** `surface-container-lowest` background. 
*   **Focus State:** The bottom edge glows with a 2px `primary-fixed` underline. No full-box stroke.
*   **Technical Feel:** Labels should be in `label-sm` (Space Grotesk) and uppercase to mimic an instrument panel.

### Specialized Components
*   **The Radar Hex:** Used for player attributes. The outer web uses `outline-variant` at 20%. The "Player Area" fill uses `primary-container` at 30% opacity with a 2px solid `primary` stroke.
*   **Confidence Meter:** A horizontal bar for AI predictions. Background: `surface-container-highest`. Fill: A gradient from `primary-container` to `secondary-container` (Cyan to Neon Green).

---

## 6. Do’s and Don’ts

### Do
*   **DO** use `secondary_fixed` (#79ff5b) exclusively for positive performance metrics and "Buy" recommendations.
*   **DO** use intentional asymmetry. For example, a player's profile picture can "break" the container bleed, overlapping two surface tiers.
*   **DO** use `spacing-12` and `spacing-16` for page-level sectioning to maintain a premium, editorial feel.

### Don’t
*   **DON'T** use 100% opaque white text. Use `on-surface-variant` (#b9caca) for secondary info to maintain the dark-room atmosphere.
*   **DON'T** use standard rounded corners. Stick to `sm` (0.125rem) or `md` (0.375rem) for a sharper, more "military-grade" look. Never use `full` circles for buttons.
*   **DON'T** use divider lines. If the data feels cluttered, increase the spacing scale or shift the surface tier. Darkness is your divider.