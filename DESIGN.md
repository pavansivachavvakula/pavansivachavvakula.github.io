# Design System — Yozakura Night Garden

## World & Concept
Inspired by Kyoto *Yozakura* (night cherry blossom viewing) and *urushi* lacquerware. Deep midnight indigo surfaces pair with warm lantern-ivory typography, pale moonlit sakura blossoms, and vermilion hanko-seal accents.

## Color Tokens
- **Sky Ground (`--yozakura-sky`)**: `#09101E` (hero gradient `#0D1526` → `#09101E` → `#070C17`)
- **Urushi Lacquer Surface (`--yozakura-lacquer`)**: `#11192A` (`1px solid rgba(244, 239, 230, 0.12)` border, `12px` radius)
- **Lantern Ivory Ink (`--yozakura-ivory`)**: `#F4EFE6`
- **Muted Indigo Secondary (`--yozakura-muted`)**: `#A8B2C2` / `#7C8698`
- **Sakura Blossom Pink (`--yozakura-sakura`)**: `#F7D4DE`
- **Vermilion Seal Accent (`--yozakura-vermilion`)**: `#D6453A` (hover `#E25348`)

## Typography
- **Display (`--font-display`)**: `Noto Serif JP` (500, 700) — measured and ranked against the approved comp (`clamp(2rem, 3.6vw, 3.05rem)` in Hero, `3xl–4xl` section headings).
- **Body & UI (`--font-sans`)**: `Albert Sans` (400, 500, 600, 700).
- **Tabular Data & IDs (`--font-mono`)**: `JetBrains Mono` (400, 500) for dates, certification numbers, and pipeline IDs.

## Motion & Accessibility
- **Curve (`--ease-out`)**: `cubic-bezier(0.23, 1, 0.32, 1)` (`160–280ms`).
- **Press Feedback**: `scale(0.97)` on `:active` for `.yozakura-btn-primary` and `.yozakura-btn-secondary`.
- **Pointer Gating**: Hover transitions gated behind `@media (hover: hover) and (pointer: fine)`.
- **Reduced Motion**: `MotionConfig reducedMotion="user"` and `@media (prefers-reduced-motion: reduce)` disable petal drift and movement transforms while keeping opacity transitions.
