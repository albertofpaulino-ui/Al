# NURIA LABS Website Revamp - PRD

## Original Problem Statement
Revamp NURIA LABS HTML website with modern look and feel inspired by Revolut (fintech giant) and Apple (sophisticated design), acting as chief digital product designers of both brands.

## User Choices
- **Color Scheme**: Hybrid (dark hero/vault sections, light content sections)
- **Animation Style**: Combination of subtle micro-interactions (Apple) + bold transitions (Revolut)
- **Typography**: Designer's choice - selected Geist + Inter font pairing
- **Emphasis**: The Vault™ section prominently featured
- **Content**: All existing content preserved

## Architecture
- **Framework**: React 19 with Framer Motion for animations
- **Styling**: Tailwind CSS with custom design system
- **Type**: Single-page marketing website
- **Build Tool**: Create React App with CRACO

## User Personas
1. **C-Suite Executives** - Evaluating enterprise AI transformation
2. **Compliance Officers** - Seeking EU AI Act compliance solutions
3. **Technology Leaders** - Looking for comprehensive AI governance

## Core Requirements (Static)
- [x] Modern Revolut + Apple hybrid design
- [x] Dark theme for hero/vault/pricing/academy/compliance/contact sections
- [x] Light theme for solutions/timeline/governance/results/ROI calculator sections
- [x] Glass-morphism navigation with smooth scrolling
- [x] The Vault™ flagship product emphasis with 3D visual
- [x] Interactive ROI Calculator
- [x] Functional contact form
- [x] 12 Integrated Layers showcase
- [x] 10 Global Jurisdictions compliance coverage
- [x] Regulatory Timeline visualization
- [x] Academy certification programs
- [x] Tiered pricing with highlighted Growth tier
- [x] Case studies/Results section
- [x] Responsive design with mobile navigation

## What's Been Implemented (Feb 21, 2026)
1. **Navigation** - Glass-morphism sticky navbar with smooth scrolling
2. **Hero Section** - Dark theme, gold gradient text, animated background elements, key stats
3. **The Vault™ Section** - Premium flagship product reveal with 3D-like vault visual, animated rings, global market coverage grid, capabilities grid
4. **Solutions Section** - 12 Integrated Layers in clean light theme bento grid
5. **Compliance Section** - 10 jurisdictions with checkmark lists
6. **Timeline Section** - Regulatory events with status indicators (live/upcoming/future)
7. **Governance Section** - 6 feature cards with icons
8. **Academy Section** - 3 certification programs, stats
9. **ROI Calculator** - Interactive with dynamic calculations
10. **Pricing Section** - 3 tiers + premium tier, Growth highlighted
11. **Results Section** - 6 case studies with stats
12. **Contact Section** - Full form with contact info cards
13. **Footer** - Brand logo and copyright

## Design System
- **Colors**: Gold (#D4A574, #E8C4A0, #8C6A42), Dark (#020204, #0E0E10), Light (#FFFFFF, #F9F9FB)
- **Typography**: Geist (headings), Inter (body), Space Grotesk (accents)
- **Components**: Glass cards, gold gradient buttons, dark/light cards
- **Animations**: Framer Motion fade-up, scale, stagger

## Prioritized Backlog
### P0 (Done)
- Complete website revamp with all sections

### P1 (Future Enhancements)
- Add actual form submission backend
- Add loading states for form
- Add success/error toast notifications

### P2 (Nice to Have)
- Add scroll-triggered parallax effects
- Add video background option for hero
- Add testimonials carousel
- Add FAQ accordion section

## Next Tasks
1. Consider adding backend form submission handler
2. Add analytics tracking (Google Analytics/Plausible)
3. Consider SEO meta tags optimization
4. Add schema.org structured data
