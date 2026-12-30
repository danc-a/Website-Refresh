# WordPress Gutenberg Conversion Guide — JZW Architects Draft

Every section of this Astro homepage is built as a standalone, semantic BEM-classed block using shared CSS custom properties (`src/styles/tokens.css`) and zero framework runtime dependencies.

## 1:1 Block Mapping

| Astro Component | CSS Scope | WordPress Gutenberg Equivalent |
|---|---|---|
| `src/styles/tokens.css` | `:root`, `.jzw-*` | Appearance → Customize → Additional CSS (or `theme.json`) |
| `SiteHeader.astro` | `.jzw-header` | Template Part: Header (Site Logo + Navigation block) |
| `HeroCarousel.astro` | `.jzw-hero` | Custom HTML Block (or slider block plugin wrapping Cover blocks) |
| `FirmIntroBand.astro` | `.jzw-firm` | Group → Columns (50/50) → Heading / Paragraph / Buttons + Image |
| `StatsBar.astro` | `.jzw-stats` | Full-width dark Group → 4-Column Columns Block |
| `PortfolioShowcaseGrid.astro` | `.jzw-portfolio` | 2×2 Cover Block Grid + Query Loop / Portfolio CPT Grid |
| `ServicesSection.astro` | `.jzw-services` | Custom HTML Block (or Tabs block) |
| `ClientsBand.astro` | `.jzw-clients` | Group → Centered Heading + Paragraph + Image Block |
| `ProjectCtaBand.astro` | `.jzw-cta` | Full-width dark Group → 2-Column Columns Block |
| `SiteFooter.astro` | `.jzw-footer` | Template Part: Footer |

## Brand Palette (Verified from `Logos/JZW Logo.png` & `DAN'S CUT.pptx`)
- **Brand Orange**: `#F15A25` (hover `#D64716`)
- **Brand Charcoal**: `#626467`
- **Deep Architectural Charcoal**: `#2B2D30` / `#1E2022`
- **Warm Stone Surface**: `#F5F4F1`
- **Hairline Border**: `#DFDDD8`

## Open Copy Check Before Launch
- **Slide 10** states **"6 offices across Utah"**, while **Slide 27** footer lists 5 cities (`North Salt Lake | Layton | Heber City | Lehi | St. George`). Confirm final office count and addresses before publishing.
