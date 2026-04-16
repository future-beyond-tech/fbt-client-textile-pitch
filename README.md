# FBT Retail — Sales Pitch Website

A mobile-first pitch site built for a single retail client (D-Mart style dukaan, ~₹50K/day revenue) pitching a ₹25,000 custom Retail Management System with barcode-powered billing, inventory, staff, and customer management.

## Stack

- Vite + React 18 + TypeScript
- Tailwind CSS v3 (custom design tokens)
- Framer Motion (scroll animations, page transitions)
- Recharts (5-year cost comparison bar chart)
- Lucide React (icons)
- Google Fonts: Inter, Space Grotesk, Playfair Display

## Getting started

```bash
npm install
npm run dev       # local dev at http://localhost:5173
npm run build     # production build
npm run preview   # preview the build
```

## File layout

```
src/
  App.tsx                         # page composition
  main.tsx                        # entry
  index.css                       # Tailwind + custom utilities
  components/
    Hero.tsx
    Problem.tsx
    Workflow.tsx                  # 6-stage animated timeline
    Modules.tsx                   # 7 module cards, swipe on mobile
    PosDemoSection.tsx
    Pricing.tsx                   # 3 cards + 5-year chart
    Timeline.tsx                  # 8-week gantt
    Trust.tsx
    FAQ.tsx
    FinalCTA.tsx
    MobileBottomBar.tsx
    primitives/
      AnimatedBarcode.tsx
      ScanDemo.tsx
      CountUp.tsx
      WorkflowStage.tsx
      PricingCard.tsx
      MobilePOS.tsx                # interactive fake POS
```

## Design tokens

- `midnight` #0A0E27 (base)
- `ivory` #FAF7F2 (warm light sections)
- `lime` #C6FF3D (CTAs, accents)
- `terracotta` #E87C5B (highlights, warnings)
- `graphite` #2A2E3F

Display font: Space Grotesk. Body: Inter. Italic serif accent: Playfair Display.

## Notes

- Mobile-first. Breakpoints escalate to a 1920px desktop.
- Below-fold sections are lazy-loaded.
- All animations use `transform` / `opacity` (GPU-accelerated).
- Smooth scroll behavior, prefers-reduced-motion respected.
