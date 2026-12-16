# OHO TECH — Human-Directed Design Refinement Audit

**Brand:** OHO TECH (`COGNISOFTO TECHNOLOGIES PRIVATE LIMITED`)  
**Palette:** Obsidian & Amber (`#0B0B0B`, `#111111`, `#181818`, `#242424`, `#FF9B36`, `#F3D0A1`, `#F8F6F2`, `#C5BDB2`)  

## 1. Visual Defects Identified Across Homepage Components

| Component | AI-Template / Visual Defects Identified | Planned Refinement |
| :--- | :--- | :--- |
| `HeroExperience.tsx` | Auto-switching panoramic slides, continuous `scale-[1.03]` zoom, 3-line all-caps headline, monospace `SYSTEM STATUS: NOMINAL (99.999% SLA)` badge clutter, multiple gradient overlays | Single calm editorial hero with `/oho_tech_dev_team_background.png`, natural sentence-case headline, controlled max-width, concise paragraph, 1 primary Amber CTA + 1 restrained secondary CTA, zero continuous zoom |
| `InteractiveMarquee.tsx` | Perpetual horizontal marquee loop with velocity skew (`-6deg` to `+6deg`), 12 uppercase badges including unverified/unused tech (`APACHE KAFKA`, `GRAPHQL FEDERATION`, `ZERO-TRUST RBAC`) | Clean static editorial technology strip listing only verified stack technologies used in this repository (`Next.js 16`, `React 19`, `TypeScript`, `Tailwind CSS 4`, `Spring Boot 4`, `PostgreSQL`, `Docker`) |
| `PlatformEnginesShowcase.tsx` | Repetitive rounded dark cards, all-caps titles, synthetic telemetry numbers (`< 2 Hours`, `RSA-4096`), jargon (`sovereign`, `zero build latency`) | Editorial structured 3-pillar layout on Graphite (`#181818` / `#242424`) with straightforward business explanations and clear links |
| `ProductDiscoveryBanner.tsx` | Repetitive identical card grid, all-caps badges, `SYSTEM #001` monospace tags | Portfolio-focused layout with warm-neutral / graphite contrast, clear product purpose, key capability, and direct links (including TRACKORA) |
| `ServicesExperience.tsx` | Over-decorated glowing cards, unverified claims (`100 / 100 Speed`, `99.99% Availability`, `120 FPS ProMotion`, `< 0.4s Edge FCP`) | Horizontal editorial service rows with selective imagery, sentence-case headings, and plain-English descriptions |
| `ProofWall.tsx` | 6 unverified client testimonials with synthetic names, star ratings, and unsubstantiated metrics (`400+ Beds • 0 Outages`, `ISO 27001 Audit Passed First Cycle`, `45,000+ Concurrent Students`) | Remove all unverified testimonials & star ratings; replace with verified OHO TECH engineering case studies from `src/config/work.ts` |
| `DirectorSection.tsx` | `Tilt3D` hover gimmick, floating shield badge over portrait, glowing ring, all-caps eyebrow | Spacious editorial leadership section with `/japabandhu_kampa.jpeg`, natural typography, and authentic leadership statement |
| `FinalCTA.tsx` | Massive `xl:text-9xl` all-caps headline, radial glow, excessive GSAP scroll triggers | Clean, restrained conversion section with clear sentence-case heading, primary action, and preserved `onOpenEstimate` modal workflow |
